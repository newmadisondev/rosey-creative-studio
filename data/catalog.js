/* PRICES, PRODUCTS AND BOOKING TIMES. Every number here is a sample until Maryrose sets it. */
window.ROSEY = {
  /* CHECKOUT. With endpoint empty, the basket runs a practice checkout that takes no money.
     To take real payments, follow square/README.md and paste the address it gives you here. */
  checkout:{ endpoint:'', shipping:6, tax:.055, fee:[.033,.30] },
  phone:'(608) 588-0606', email:'hello@trillium.studio', address:'133 N Lexington St, Spring Green, WI 53588',
  services:[
    { id:'print', name:'Screen printing', from:'$14', unit:'a shirt, 24 or more', text:'Shirts, hoodies and totes, printed by hand on a manual press in the shop.' },
    { id:'embroidery', name:'Embroidery', from:'$12', unit:'a piece, 12 or more', text:'Hats, jackets, beanies and polos, stitched with your logo.' },
    { id:'design', name:'Print design', from:'$65', unit:'an hour', text:'Bring a sketch, a photo or half an idea. Maryrose designs most of the work here.' },
    { id:'stores', name:'Team stores', from:'$75', unit:'to set up', text:'An online store for your school, team or fundraiser. People order their own sizes.' }
  ],
  live:[
    { name:'One design', price:750, more:'$60 each extra hour' },
    { name:'Two designs', price:900, more:'$90 each extra hour' },
    { name:'Three designs', price:1050, more:'$120 each extra hour' }
  ],
  /* AVAILABLE NOW. What is in the shop today. stock is how many of each size, or one number. */
  products:[
    { id:'driftless', name:'Driftless tee', price:32, type:'Shirts', shape:'tee', cloth:'#3f7552', ink:'#f3ead0', art:'hills', sizes:['S','M','L','XL','2XL'], stock:{S:3,M:5,L:4,XL:2} },
    { id:'rose-tee', name:'Block rose tee', price:32, type:'Shirts', shape:'tee', cloth:'#efe9da', ink:'#a9501c', art:'rose', sizes:['S','M','L','XL','2XL'], stock:{S:2,M:4,L:6,XL:3,'2XL':1} },
    { id:'rose-crew', name:'Rose crewneck', price:54, type:'Shirts', shape:'crew', cloth:'#1d1b1a', ink:'#e9b9a0', art:'rose', sizes:['S','M','L','XL'], stock:{M:2,L:1} },
    { id:'mighty', name:'Small but mighty kids tee', price:24, type:'Shirts', shape:'tee', cloth:'#e2b13c', ink:'#1d1b1a', art:'mighty', sizes:['2T','4T','6','8'], stock:{'2T':2,'4T':3,'6':1} },
    { id:'tote', name:'Spring Green tote', price:24, type:'Goods', shape:'tote', cloth:'#f1ead9', ink:'#3f7552', art:'hills', stock:12 },
    { id:'bandana', name:'Rose bandana', price:18, type:'Goods', shape:'bandana', cloth:'#a9501c', ink:'#ffffff', art:'rose', stock:3 },
    { id:'mendkit', name:'Mending kit', price:28, type:'Goods', shape:'kit', cloth:'#23415a', ink:'#ffffff', art:'stitch', stock:6 },
    { id:'gift', name:'Workshop gift card', price:50, type:'Gift cards', shape:'card', cloth:'#a9501c', ink:'#ffffff', art:'gift' }
  ],
  booking:{
    services:['Plan a shirt order','Talk through a design','Private workshop','Live printing at my event'],
    days:[1,3,4,5], times:['10:00','11:00','13:00','14:00','15:00'], skip:['12-24','12-25','12-31','01-01'], weeks:4
  },
  estimate:{ // cost of a blank, then print cost per piece by quantity
    items:{ 'T-shirt':6.5, 'Tote bag':5, 'Crewneck':16, 'Hoodie':21 },
    tiers:[[12,8],[24,6.75],[48,4.75],[72,4],[144,3.25]], extraColor:.9, screen:20
  }
};
