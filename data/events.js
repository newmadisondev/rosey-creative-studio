/* THE CALENDAR. This is the only file to change when dates change.
   One line per event. Times are 24-hour. For something weekly, use from + until
   instead of date. "sample: true" marks dates made up for the preview. */
window.ROSEY_EVENTS = [
  { id:'container', name:'Creative Container', kind:'gathering', from:'2026-12-29', until:'2027-06-29', start:'18:00', end:'20:00',
    price:20, donation:true, blurb:'A weekly group for drawing, painting, textiles, sewing and beading. Start something, continue something or finish something, in good company. Bring your own project or use the materials here.' },

  { id:'closed-ny', name:'Studio closed', kind:'closed', date:'2027-01-01', to:'2027-01-03', sample:true, blurb:'The studio is closed for the New Year weekend.' },

  { id:'tote-jan', name:'Print Your Own Tote', kind:'workshop', date:'2027-01-09', start:'10:00', end:'13:00', price:45, spots:8, sample:true, blurb:'Pull your first screen print. Choose from ready-made designs, mix a color and go home with two totes you printed yourself.' },
  { id:'sp-jan', name:'Screen Printing 101', kind:'workshop', date:'2027-01-14', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt and know how it was made.' },
  { id:'mend-jan', name:'Artful Mending', kind:'workshop', date:'2027-01-17', start:'13:00', end:'16:00', price:55, spots:10, sample:true, blurb:'Three ways to save clothes you love: darning, sashiko stitching and patching. Bring a piece that needs help.' },
  { id:'val', name:'Block-Print Valentines', kind:'workshop', date:'2027-01-23', start:'10:00', end:'13:00', price:50, spots:10, sample:true, blurb:'Carve a small block and print a stack of cards. Paper, ink and envelopes are included.' },
  { id:'emb-jan', name:'Embroidery Basics', kind:'workshop', date:'2027-01-28', start:'17:30', end:'20:00', price:55, spots:8, sample:true, blurb:'Five stitches that cover almost everything, practiced on a bandana you keep.' },
  { id:'open-jan', name:'Open Studio', kind:'open', date:'2027-01-30', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask anything about a shirt order or a class.' },

  { id:'lny', name:'Lunar New Year', kind:'workshop', date:'2027-02-06', start:'10:00', end:'16:00', price:60, spots:12, sample:true, blurb:'A day of making for the Year of the Goat: cards, a small sculpture and a light lunch together.' },
  { id:'sp-feb', name:'Screen Printing 101', kind:'workshop', date:'2027-02-11', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt and know how it was made.' },
  { id:'mend-feb', name:'Artful Mending', kind:'workshop', date:'2027-02-21', start:'13:00', end:'16:00', price:55, spots:10, sample:true, blurb:'Darning, sashiko stitching and patching. Bring a piece that needs help.' },
  { id:'open-feb', name:'Open Studio', kind:'open', date:'2027-02-27', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask anything about a shirt order or a class.' },

  { id:'bangle', name:'Bangle Workshop', kind:'workshop', date:'2027-03-07', start:'11:00', end:'15:00', price:90, spots:8, sample:true, blurb:'Shape a bangle in silver, copper and brass, with plenty of room to make it yours. No jewelry experience needed.' },
  { id:'sp-mar', name:'Screen Printing 101', kind:'workshop', date:'2027-03-11', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press: film, burning a screen, inking and printing. You take home a shirt.' },
  { id:'spring', name:'First Day of Spring Posters', kind:'workshop', date:'2027-03-20', start:'10:00', end:'13:00', price:50, spots:10, sample:true, blurb:'Print a two-color wildflower poster to mark the equinox.' },
  { id:'open-mar', name:'Open Studio', kind:'open', date:'2027-03-27', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask anything about a shirt order or a class.' },
  { id:'sp-apr', name:'Screen Printing 101', kind:'workshop', date:'2027-04-08', start:'17:30', end:'20:00', price:75, spots:6, sample:true, blurb:'The whole process on the manual press, start to finish.' },
  { id:'tote-apr', name:'Print Your Own Tote', kind:'workshop', date:'2027-04-17', start:'10:00', end:'13:00', price:45, spots:8, sample:true, blurb:'Pull your first screen print and go home with two totes.' },
  { id:'open-apr', name:'Open Studio', kind:'open', date:'2027-04-24', start:'11:00', end:'14:00', price:0, sample:true, blurb:'Stop in, see the press run and ask questions.' }
];
