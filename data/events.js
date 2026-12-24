/* THE CALENDAR. This is the only file to change when dates change.
   One line per event. Times are 24-hour. For something weekly, use from + until
   instead of date. "sample: true" marks dates made up for the preview.
   An event with no start time shows as "Time TBA". */
window.ROSEY_SERIES = {
  winter: 'Part of A Winter of Workshops, ten Saturdays of hands-on creativity with Ali Kauss Adornment. Save the date. Details, time and registration are to come.'
};
window.ROSEY_EVENTS = [
  { id:'container', name:'Creative Container', kind:'gathering', from:'2026-12-29', until:'2027-06-29', start:'18:00', end:'20:00',
    price:20, donation:true, blurb:'A weekly group for drawing, painting, textiles, sewing and beading. Start something, continue something or finish something, in good company. Bring your own project or use the materials here.' },

  /* A Winter of Workshops, from the printed card. When a time and price are set, add them to the line:
     start:'10:00', end:'13:00', price:60, spots:10, and replace the blurb. */
  { id:'winter-01-09', name:'Intention Bangle', kind:'workshop', date:'2027-01-09', series:'winter' },
  { id:'winter-01-23', name:'Stacking Rings', kind:'workshop', date:'2027-01-23', series:'winter' },
  { id:'winter-02-06', name:'Lunar New Year', kind:'workshop', date:'2027-02-06', series:'winter' },
  { id:'winter-02-13', name:'Galentines', kind:'workshop', date:'2027-02-13', series:'winter' },
  { id:'winter-02-27', name:'Mini Lino Cut', kind:'workshop', date:'2027-02-27', series:'winter' },
  { id:'winter-03-06', name:'International Women’s Day', kind:'workshop', date:'2027-03-06', series:'winter' },
  { id:'winter-03-20', name:'Fold Forming', kind:'workshop', date:'2027-03-20', series:'winter' },
  { id:'winter-04-03', name:'Cold Connections', kind:'workshop', date:'2027-04-03', series:'winter' },
  { id:'winter-04-17', name:'Tarot: Beyond the Guidebook', kind:'workshop', date:'2027-04-17', series:'winter' },
  { id:'winter-05-01', name:'May Day Event', kind:'workshop', date:'2027-05-01', series:'winter' },

  { id:'closed-ny', name:'Studio closed', kind:'closed', date:'2027-01-01', to:'2027-01-03', sample:true, blurb:'The studio is closed for the New Year weekend.' },

  { id:'sp-jan', name:'Screen Printing 101', kind:'workshop', date:'2027-01-14', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt and know how it was made.' },
  { id:'mend-jan', name:'Artful Mending', kind:'workshop', date:'2027-01-17', start:'13:00', end:'16:00', price:55, spots:10, sample:true, blurb:'Three ways to save clothes you love: darning, sashiko stitching and patching. Bring a piece that needs help.' },
  { id:'emb-jan', name:'Embroidery Basics', kind:'workshop', date:'2027-01-28', start:'17:30', end:'20:00', price:55, spots:8, sample:true, blurb:'Five stitches that cover almost everything, practiced on a bandana you keep.' },
  { id:'open-jan', name:'Open Studio', kind:'open', date:'2027-01-30', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask anything about a shirt order or a class.' },

  { id:'sp-feb', name:'Screen Printing 101', kind:'workshop', date:'2027-02-11', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt and know how it was made.' },
  { id:'mend-feb', name:'Artful Mending', kind:'workshop', date:'2027-02-21', start:'13:00', end:'16:00', price:55, spots:10, sample:true, blurb:'Darning, sashiko stitching and patching. Bring a piece that needs help.' },

  { id:'sp-mar', name:'Screen Printing 101', kind:'workshop', date:'2027-03-11', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt.' },
  { id:'open-mar', name:'Open Studio', kind:'open', date:'2027-03-27', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask anything about a shirt order or a class.' },
  { id:'sp-apr', name:'Screen Printing 101', kind:'workshop', date:'2027-04-08', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press, start to finish.' },
  { id:'open-apr', name:'Open Studio', kind:'open', date:'2027-04-24', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask questions.' }
];
