/* SHIRTS TO PICK FROM. The styles, colors, sizes and photos are in data/sanmar.js, which is made
   from SanMar's product list. To add or remove a style, change tools/styles.txt and run tools/sanmar.py. */
window.ROSEY_BLANKS = {
  /* Where a submitted quote goes. Empty means practice: nothing is sent. A form service that
     accepts JSON and emails it to the studio works here. */
  endpoint:'',
  note:'Rosey Creative Studio can usually make your finished, decorated piece for less than the retail price you see on the supplier’s own store.',
  suppliers:{
    ss:{ name:'S&S Activewear', site:'https://www.ssactivewear.com/' },
    sm:{ name:'SanMar', site:'https://shop.companycasuals.com/' }
  }
};
