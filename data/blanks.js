/* SHIRTS TO PICK FROM. Real styles that S&S Activewear and SanMar carry, checked December 2026.
   This is a starter list of popular styles, not the full catalogs, and colors are a selection.
   To add one: copy a line, change the style number, name, sizes and colors.
   Every color name needs a shade in "shades" below. Shades are close, not exact. */
window.ROSEY_BLANKS = {
  /* Where a submitted quote goes. Empty means practice: nothing is sent. A form service that
     accepts JSON and emails it to the studio works here. */
  endpoint:'',
  note:'Rosey Creative Studio can usually make your finished, decorated piece for less than the retail price you see on the supplier’s own store.',
  suppliers:{
    ss:{ name:'S&S Activewear', site:'https://www.ssactivewear.com/' },
    sm:{ name:'SanMar', site:'https://shop.companycasuals.com/' }
  },
  styles:[
    { no:'3001', brand:'Bella+Canvas', name:'Jersey tee', type:'Tees', shape:'tee', from:'ss', page:'p/bella/3001', about:'Soft, light and fitted. 4.2 oz ring-spun cotton.', sizes:['XS','S','M','L','XL','2XL','3XL','4XL','5XL'],
      colors:['White','Black','Natural','Navy','True Royal','Kelly','Forest','Military Green','Sage','Rust','Red','Maroon','Mustard','Mauve','Steel Blue','Asphalt'] },
    { no:'1717', brand:'Comfort Colors', name:'Garment-dyed tee', type:'Tees', shape:'tee', from:'ss', page:'p/comfort_colors/1717', about:'Heavy, washed and broken in. 6.1 oz ring-spun cotton.', sizes:['S','M','L','XL','2XL','3XL','4XL'],
      colors:['Ivory','White','Black','Pepper','Moss','Blue Spruce','Seafoam','Sage','Blue Jean','True Navy','Brick','Yam','Crimson','Butter','Berry','Chalky Mint'] },
    { no:'5000', brand:'Gildan', name:'Heavy Cotton tee', type:'Tees', shape:'tee', from:'ss', page:'p/gildan/5000', about:'The dependable one for teams and events. 5.3 oz cotton.', sizes:['S','M','L','XL','2XL','3XL','4XL','5XL'],
      colors:['White','Black','Sport Grey','Navy','Royal','Red','Maroon','Forest Green','Irish Green','Military Green','Gold','Orange','Purple','Light Blue','Sand','Charcoal'] },
    { no:'PC54', brand:'Port & Company', name:'Core Cotton tee', type:'Tees', shape:'tee', from:'sm', page:'T-Shirts/c/tshirts', about:'A sturdy everyday tee in a wide range of sizes. 5.4 oz cotton.', sizes:['S','M','L','XL','2XL','3XL','4XL','5XL','6XL'],
      colors:['Jet Black','Natural','Ash','Athletic Heather','Dark Heather Grey','Graphite Heather','Heather Navy','Heather Royal','Heather Red','Heather Purple'] },
    { no:'DT6000', brand:'District', name:'Very Important Tee', type:'Tees', shape:'tee', from:'sm', page:'T-Shirts/c/tshirts', about:'Soft and light, and it holds a print well. 4.3 oz ring-spun cotton.', sizes:['XS','S','M','L','XL','2XL','3XL','4XL','5XL','6XL'],
      colors:['White','Black','Charcoal','Gardenia','Desert Tan','Coyote Brown','Olive','Evergreen','Eucalyptus Blue','Neptune Blue','New Navy','Deep Royal','Classic Red','Russet','Desert Rose','Plum'] },
    { no:'5000B', brand:'Gildan', name:'Youth Heavy Cotton tee', type:'Kids', shape:'tee', from:'ss', page:'p/gildan/5000b', about:'The kids’ match for the Gildan 5000. 5.3 oz cotton.', sizes:['XS','S','M','L','XL'],
      colors:['White','Black','Sport Grey','Navy','Royal','Red','Maroon','Forest Green','Irish Green','Gold','Orange','Purple','Light Blue','Light Pink'] },
    { no:'18500', brand:'Gildan', name:'Heavy Blend hoodie', type:'Sweatshirts', shape:'hoodie', from:'ss', page:'p/gildan/18500', about:'The classic pullover hoodie. 8 oz cotton and polyester.', sizes:['XS','S','M','L','XL','2XL','3XL','4XL','5XL'],
      colors:['White','Black','Sport Grey','Dark Heather','Navy','Royal','Red','Maroon','Forest','Irish Green','Military Green','Gold','Orange','Purple','Sand','Charcoal'] },
    { no:'3719', brand:'Bella+Canvas', name:'Sponge fleece hoodie', type:'Sweatshirts', shape:'hoodie', from:'ss', page:'p/bella/3719', about:'Softer and more fitted than most hoodies. 8 oz fleece.', sizes:['XS','S','M','L','XL','2XL','3XL'],
      colors:['White','Black','Athletic Heather','Natural','Tan','Military Green','Forest','Navy','True Royal','Steel Blue','Maroon','Mauve','Vintage White','Storm'] },
    { no:'PC78H', brand:'Port & Company', name:'Core Fleece hoodie', type:'Sweatshirts', shape:'hoodie', from:'sm', page:'Sweatshirts/c/sweatshirts', about:'Midweight and warm, in sizes up to 6XL. 7.8 oz fleece.', sizes:['S','M','L','XL','2XL','3XL','4XL','5XL','6XL'],
      colors:['White','Jet Black','Athletic Heather','Dark Heather Grey','Navy','Royal','Red','Maroon','Dark Green','Kelly','Olive','Gold','Orange','Purple','Sand','Carolina Blue'] },
    { no:'18000', brand:'Gildan', name:'Heavy Blend crewneck', type:'Sweatshirts', shape:'crew', from:'ss', page:'p/gildan/18000', about:'A plain, warm crewneck. 8 oz cotton and polyester.', sizes:['XS','S','M','L','XL','2XL','3XL','4XL','5XL'],
      colors:['White','Black','Sport Grey','Dark Heather','Navy','Royal','Red','Maroon','Forest','Irish Green','Military Green','Light Blue','Light Pink','Sand'] },
    { no:'K500', brand:'Port Authority', name:'Silk Touch polo', type:'Polos', shape:'polo', from:'sm', page:'Polos/c/polos', about:'Good for embroidery and staff shirts. 5 oz pique.', sizes:['XS','S','M','L','XL','2XL','3XL','4XL','5XL','6XL'],
      colors:['White','Black','Steel Gray','Navy','Royal','Red','Burgundy','Dark Green','Kelly Green','Gold','Orange','Purple','Light Blue','Stone'] },
    { no:'112', brand:'Richardson', name:'Snapback trucker cap', type:'Hats', shape:'cap', from:'ss', page:'p/richardson/112', about:'The trucker cap everyone asks for. Great with embroidery.', sizes:['M/L','XL'],
      colors:['Black','Black/White','Charcoal/White','Heather Grey/Black','Heather Grey/White','Navy','Navy/White','Navy/Khaki','Loden','Loden/Black','Red/White','Royal/White'] },
    { no:'C112', brand:'Port Authority', name:'Snapback trucker cap', type:'Hats', shape:'cap', from:'sm', page:'Headwear/c/headwear', about:'A mesh-back cap in one adjustable size.', sizes:['One size'],
      colors:['Black','Black/White','Coyote Brown','Dark Green/White','Flame Red/White','Heather Grey/Black','Heather Grey/White','Olive Drab Green','Olive Drab Green/Black','Rich Navy','Rich Navy/White','Orange/White'] },
    { no:'B100', brand:'Port Authority', name:'Twill grocery tote', type:'Bags', shape:'tote', from:'sm', page:'Bags/c/bags', about:'A roomy cotton twill tote, 13 inches wide and 7 deep.', sizes:['One size'],
      colors:['Natural','Black','Navy'] }
  ],
  shades:{ White:'#ffffff',Black:'#1b1b1d','Jet Black':'#1b1b1d',Natural:'#efe6d2',Navy:'#1f2a44','True Navy':'#27304a','New Navy':'#222c45','Rich Navy':'#1f2a47','Heather Navy':'#3b4660','True Royal':'#24499c',Royal:'#2450a8','Deep Royal':'#23418f','Heather Royal':'#4668ae',Kelly:'#1c8a4c','Kelly Green':'#1c8a4c','Irish Green':'#1f9a50',Forest:'#24402f','Forest Green':'#24402f','Dark Green':'#1f4030',Evergreen:'#2c4a3c','Military Green':'#5f6245',Olive:'#5a5a3c','Olive Drab Green':'#5c5b3d',Loden:'#50543c',Moss:'#6b6d4b',Sage:'#94a084',Seafoam:'#8fc1ae','Chalky Mint':'#9ad3cb','Eucalyptus Blue':'#8fb0ac','Blue Spruce':'#4e6a62',Rust:'#a9502c',Russet:'#8b4a35',Brick:'#8f3f42',Yam:'#d1743c',Red:'#bf2233','Classic Red':'#bb2131','Flame Red':'#bd2230',Crimson:'#a83848','Heather Red':'#c24b58',Maroon:'#5d2030',Burgundy:'#5f2234',Berry:'#8e4a6d',Plum:'#5a3450',Purple:'#4d2f7d','Heather Purple':'#6c559a',Mustard:'#d9a13c',Gold:'#f0ae2b',Butter:'#f5dd92',Orange:'#ef6a2a',Mauve:'#c49a9a','Desert Rose':'#c08a80','Light Pink':'#f3c6d2','Light Blue':'#a9c8e4','Carolina Blue':'#74a4d6','Blue Jean':'#6f8aa4','Steel Blue':'#5b7489','Neptune Blue':'#2f7396',Sand:'#d3c5a8','Desert Tan':'#c9ac84',Tan:'#cdb390',Stone:'#d8ccb2',Khaki:'#c3ad82','Coyote Brown':'#8a6a48',Ivory:'#f6efdb',Gardenia:'#f4ecd9','Vintage White':'#f1ece0',Pepper:'#55524f',Charcoal:'#4b4c50',Asphalt:'#53555a',Storm:'#767c80',Ash:'#dfe0de','Athletic Heather':'#b9babb','Sport Grey':'#a9abae','Heather Grey':'#a5a7aa','Steel Gray':'#7b7f84','Dark Heather':'#46484d','Dark Heather Grey':'#54565b','Graphite Heather':'#5e6066' }
};
