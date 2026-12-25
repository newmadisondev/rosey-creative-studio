"""Rebuild data/sanmar.js from a SanMar Data Library download.

  python3 -I tools/sanmar.py path/to/SanMar_SDL_DS.csv

Needs Pillow. Only the styles in tools/styles.txt are used, and no price is ever copied.
The download holds wholesale prices, so keep it out of this repository.
"""
import csv, io, json, re, statistics, sys, urllib.parse, urllib.request, colorsys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = 'https://cdnm.sanmar.com/imglib/mresjpg/'
SWATCHES = 'https://cdnm.sanmar.com/swatch/gifs/'
BRANDS = {'Bella + Canvas': 'Bella+Canvas', 'Port & Co': 'Port & Company', 'Next Level Apparel': 'Next Level'}
SIZES = [z.replace('_', ' ') for z in 'NB 3M 6M 12M 18M 24M 2T 3T 4T 5T 5/6T XXS XS S S/M M One_size M/L L L/XL XL 2XL 3XL 4XL 5XL 6XL'.split()]
RENAME = {'OSFA': 'One size', 'SM': 'S', 'XXL': '2XL', '06M': '6M', '03M': '3M'}
# The color each style is first shown in. Taken in turn, so the list looks varied.
SHOW = ['Sage', 'Rust', 'Navy', 'Gold', 'Forest', 'Moss', 'Red', 'Natural', 'Teal', 'Maroon', 'Royal', 'Berry']


ANGLED = re.compile('detail|left|right', re.I)


def styles():
    for line in (ROOT / 'tools/styles.txt').read_text().splitlines():
        if line and not line.startswith('#'):
            no, name, kind, shape, about, *ss = [part.strip() for part in line.split('|')]
            yield dict(no=no, brand='', name=name, type=kind, shape=shape, about=about, **({'ss': ss[0]} if ss else {}))


def shade(file):
    """Three hex shades from SanMar's own swatch: the top left, right and bottom. Two-color items split
    corner to corner, so their right and bottom match; three-color items show the third at the bottom."""
    try:
        with urllib.request.urlopen(SWATCHES + urllib.parse.quote(file), timeout=30) as r:
            im = Image.open(io.BytesIO(r.read())).convert('RGB').resize((30, 30))
    except OSError:
        return None
    im = im.quantize(8).convert('RGB')  # flat shades, so each patch gives one color, not a blend
    px = im.load()
    patches = [(range(2, 11), range(2, 11)), (range(23, 28), range(10, 17)), (range(10, 17), range(23, 28))]  # top left, right, bottom
    return ['#%02x%02x%02x' % statistics.mode(px[x, y] for x in xs for y in ys) for xs, ys in patches]


def seen(photo):
    """The item's color as SanMar's photo shows it: the middle of the picture, without the white ground.
    Truer than the swatch, which is well off for neons and some brights."""
    try:
        with urllib.request.urlopen(PHOTOS.replace('mresjpg', 'catl') + photo, timeout=30) as r:
            im = Image.open(io.BytesIO(r.read())).convert('RGB').resize((60, 90)).crop((20, 15, 40, 60))
    except OSError:
        return None
    px = list(im.get_flattened_data() if hasattr(im, 'get_flattened_data') else im.getdata())
    item = [p for p in px if min(p) < 235]
    return '#%02x%02x%02x' % tuple(int(statistics.median(c)) for c in zip(*(item if len(item) > len(px) * .3 else px)))


def tint(photo):
    """The color part of a photo's file name, as in 1717_granite_model_back.jpg."""
    return photo.split('/')[-1].split('_model_')[0]


def order(color):
    """Greys first, light to dark, then around the color wheel."""
    r, g, b = (int(color[1][i:i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    return (0, -l) if max(r, g, b) - min(r, g, b) < .09 else (1 + int(h * 12), -l)


def main(path):
    out = {s['no']: s for s in styles()}
    found = {no: {} for no in out}
    with open(path, encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            no = r['STYLE#'].strip()
            if no not in out or r['PRODUCT_STATUS'].strip() in ('Discontinued', 'Coming soon'):
                continue
            out[no]['brand'] = BRANDS.get(r['MILL'].strip(), r['MILL'].strip())
            out[no]['full'] = ' '.join(re.sub('[®™\x99]', '', r['PRODUCT_TITLE']).replace(' - ', ' ').split()).rstrip('.')
            name = ' '.join(r['COLOR_NAME'].split()).replace('/ ', '/')
            c = found[no].setdefault(name, dict(swatch=r['COLOR_SQUARE_IMAGE'].strip(), sizes=set(), photos=[
                r[k].strip().removeprefix(PHOTOS) for k in ('FRONT_FLAT_IMAGE_URL', 'FRONT_MODEL_IMAGE_URL', 'BACK_MODEL_IMAGE_URL')]))
            size = r['SIZE'].strip()
            c['sizes'].add(RENAME.get(size, size))
    missing = [no for no in out if not found[no]]
    if missing:
        sys.exit('Not in the download: ' + ', '.join(missing))

    files = {c['swatch'] for colors in found.values() for c in colors.values()}
    with ThreadPoolExecutor(8) as pool:
        shades = dict(zip(files, pool.map(shade, files)))

    # one-color items take their shade from the photo; two-color items keep the swatch's two halves
    leads = {(no, name): next((p for p in c['photos'] if p), '') for no, colors in found.items() for name, c in colors.items() if '/' not in name}
    with ThreadPoolExecutor(16) as pool:
        looks = dict(zip(leads, pool.map(seen, leads.values())))

    rows = []
    for turn, (no, s) in enumerate(out.items()):
        sizes = sorted(set().union(*(c['sizes'] for c in found[no].values())), key=lambda z: SIZES.index(z) if z in SIZES else 99)
        colors = []
        for name, c in found[no].items():
            a, b, third = shades[c['swatch']] or ['#cccccc'] * 3
            a = looks.get((no, name)) or a
            flat, model, back = c['photos']
            if tint(back) != tint(model):  # the list sometimes pairs a back photo of another color
                back = ''
            photos = list(dict.fromkeys(p for p in (flat or model, model, back) if p))
            if s['shape'] == 'cap':  # straight on, a mesh-back cap looks like a plain one: lead with the side view
                photos.sort(key=lambda p: not ANGLED.search(p))
            row = [name, a if '/' not in name else a + b + (third if name.count('/') > 1 else ''), photos]
            if len(c['sizes']) < len(sizes):
                row.append([z for z in sizes if z in c['sizes']])
            colors.append(row)
        colors.sort(key=order)
        wanted = SHOW[turn % len(SHOW):] + SHOW[:turn % len(SHOW)]
        names = [c[0].lower() for c in colors]
        s['show'] = next((i for w in wanted for i, n in enumerate(names) if w.lower() in n), len(colors) // 2)
        s['sizes'], s['colors'] = sizes, colors
        rows.append(json.dumps(s, ensure_ascii=False, separators=(',', ':')))
    (ROOT / 'data/sanmar.js').write_text(
        '/* Made by tools/sanmar.py from SanMar’s product list. Do not edit by hand: change tools/styles.txt and run it again.\n'
        '   Each color is [name, one to three shades, [photos], [sizes, when the color comes in fewer]]. No prices. */\n'
        f"window.ROSEY_BLANKS.photos={json.dumps(PHOTOS)};\nwindow.ROSEY_BLANKS.styles=[\n" + ',\n'.join(rows) + '\n];\n')
    print(len(rows), 'styles,', sum(len(c) for c in found.values()), 'colors,', sum(v is None for v in shades.values()), 'swatches missing')


main(sys.argv[1])
