import { TOKEN_KEY } from "../utils/constants";

const RESTAURANTS = [
  {
    _id:"r1", name:"Burger Palace", cuisine:"American", category:"Burgers",
    rating:4.5, deliveryTime:25, deliveryFee:2.99, priceRange:"$$",
    image:"https://images.unsplash.com/photo-1550317138-10000687a72b?w=700&q=80",
    menuItems:[
      {_id:"m1",restaurantId:"r1",category:"Burgers",name:"Classic Smash Burger",description:"Double smashed beef patty, American cheese, pickles, special sauce",price:12.99,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80"},
      {_id:"m2",restaurantId:"r1",category:"Burgers",name:"BBQ Bacon Burger",description:"Smoky BBQ, crispy bacon, caramelized onions, cheddar",price:14.99,image:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&q=80"},
      {_id:"m3",restaurantId:"r1",category:"Chicken",name:"Crispy Chicken Sandwich",description:"Buttermilk fried chicken, slaw, sriracha mayo",price:11.99,image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300&q=80"},
      {_id:"m4",restaurantId:"r1",category:"Sides",name:"Loaded Fries",description:"Golden fries with cheese sauce, bacon bits, jalapeños",price:5.99,image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&q=80"},
      {_id:"m5",restaurantId:"r1",category:"Drinks",name:"Vanilla Milkshake",description:"Thick hand-spun vanilla shake",price:5.49},
    ],
  },
  {
    _id:"r2", name:"Pizza Fiesta", cuisine:"Italian", category:"Pizza",
    rating:4.7, deliveryTime:35, deliveryFee:1.99, priceRange:"$$",
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&q=80",
    menuItems:[
      {_id:"m6",restaurantId:"r2",category:"Pizza",name:"Margherita",description:"San Marzano tomato, buffalo mozzarella, fresh basil",price:13.99,image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&q=80"},
      {_id:"m7",restaurantId:"r2",category:"Pizza",name:"Spicy Pepperoni",description:"Double pepperoni, chilli flakes, honey drizzle",price:15.99,image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&q=80"},
      {_id:"m8",restaurantId:"r2",category:"Pizza",name:"Truffle Mushroom",description:"Wild mushrooms, truffle oil, fontina cheese",price:17.99},
      {_id:"m9",restaurantId:"r2",category:"Pasta",name:"Spaghetti Carbonara",description:"Guanciale, egg yolk, pecorino, black pepper",price:14.49,image:"https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&q=80"},
      {_id:"m10",restaurantId:"r2",category:"Sides",name:"Garlic Bread",description:"Toasted ciabatta with herb butter",price:4.49},
      {_id:"m11",restaurantId:"r2",category:"Drinks",name:"Italian Soda",description:"Sparkling water with fruit syrup",price:3.49},
    ],
  },
  {
    _id:"r3", name:"Sushi World", cuisine:"Japanese", category:"Sushi",
    rating:4.8, deliveryTime:40, deliveryFee:3.99, priceRange:"$$$",
    image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&q=80",
    menuItems:[
      {_id:"m12",restaurantId:"r3",category:"Sushi",name:"Salmon Nigiri (6pc)",description:"Sashimi-grade salmon over seasoned rice",price:14.99,image:"https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=300&q=80"},
      {_id:"m13",restaurantId:"r3",category:"Sushi",name:"Dragon Roll (8pc)",description:"Shrimp tempura, avocado, eel sauce, tobiko",price:17.99,image:"https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&q=80"},
      {_id:"m14",restaurantId:"r3",category:"Sushi",name:"Rainbow Roll (8pc)",description:"California roll topped with assorted sashimi",price:19.99},
      {_id:"m15",restaurantId:"r3",category:"Soups",name:"Miso Soup",description:"Silken tofu, wakame, green onion",price:3.99},
      {_id:"m16",restaurantId:"r3",category:"Sides",name:"Edamame",description:"Steamed salted soybeans",price:4.49},
    ],
  },
  {
    _id:"r4", name:"Taco Town", cuisine:"Mexican", category:"Mexican",
    rating:4.3, deliveryTime:20, deliveryFee:0.99, priceRange:"$",
    image:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&q=80",
    menuItems:[
      {_id:"m17",restaurantId:"r4",category:"Tacos",name:"Carne Asada Tacos (3pc)",description:"Grilled beef, cilantro, onion, salsa verde",price:10.99,image:"https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&q=80"},
      {_id:"m18",restaurantId:"r4",category:"Tacos",name:"Fish Tacos (3pc)",description:"Battered cod, chipotle slaw, avocado crema",price:11.99},
      {_id:"m19",restaurantId:"r4",category:"Burritos",name:"Chicken Burrito",description:"Grilled chicken, rice, black beans, guacamole",price:12.49,image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&q=80"},
      {_id:"m20",restaurantId:"r4",category:"Sides",name:"Guac & Chips",description:"House-made guacamole with tortilla chips",price:6.49},
    ],
  },
  {
    _id:"r5", name:"Curry House", cuisine:"Indian", category:"Indian",
    rating:4.6, deliveryTime:45, deliveryFee:2.49, priceRange:"$$",
    image:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80",
    menuItems:[
      {_id:"m21",restaurantId:"r5",category:"Curry",name:"Butter Chicken",description:"Tender chicken in rich tomato-cream sauce",price:15.99,image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&q=80"},
      {_id:"m22",restaurantId:"r5",category:"Curry",name:"Lamb Rogan Josh",description:"Slow-cooked lamb, Kashmiri spices, yogurt",price:17.99},
      {_id:"m23",restaurantId:"r5",category:"Vegetarian",name:"Palak Paneer",description:"Cottage cheese in spiced spinach gravy",price:13.99,image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80"},
      {_id:"m24",restaurantId:"r5",category:"Breads",name:"Garlic Naan (3pc)",description:"Leavened flatbread with garlic butter",price:4.99},
      {_id:"m25",restaurantId:"r5",category:"Drinks",name:"Mango Lassi",description:"Chilled yogurt drink with Alphonso mango",price:4.49},
    ],
  },
  {
    _id:"r6", name:"The Salad Lab", cuisine:"Healthy", category:"Healthy",
    rating:4.4, deliveryTime:15, deliveryFee:1.49, priceRange:"$",
    image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80",
    menuItems:[
      {_id:"m26",restaurantId:"r6",category:"Salads",name:"Caesar Supreme",description:"Romaine, parmesan crisp, sourdough croutons, anchovy dressing",price:11.99,image:"https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&q=80"},
      {_id:"m27",restaurantId:"r6",category:"Salads",name:"Greek Goddess",description:"Feta, olives, cucumber, heirloom tomato, oregano",price:12.49},
      {_id:"m28",restaurantId:"r6",category:"Bowls",name:"Quinoa Power Bowl",description:"Quinoa, roasted veggies, tahini, chickpeas, seeds",price:13.99},
      {_id:"m29",restaurantId:"r6",category:"Smoothies",name:"Green Detox Smoothie",description:"Spinach, banana, ginger, coconut water",price:6.99},
    ],
  },
];

let ORDERS = [];
const delay = (ms=350) => new Promise(r=>setTimeout(r,ms));

const mockResponse = async (method, url, body) => {
  await delay();
  const token = localStorage.getItem("food_app_token");

  if (url==="/auth/login" && method==="POST") {
    const users = JSON.parse(localStorage.getItem("mock_users")||"[]");
    const user = users.find(u=>u.email===body.email && u.password===body.password);
    if (!user) throw {response:{data:{message:"Invalid email or password"}}};
    return {data:{token:"mock_token_"+user._id, user:{_id:user._id,name:user.name,email:user.email}}};
  }
  if (url==="/auth/signup" && method==="POST") {
    const users = JSON.parse(localStorage.getItem("mock_users")||"[]");
    if (users.find(u=>u.email===body.email)) throw {response:{data:{message:"Email already registered"}}};
    const newUser={_id:"u"+Date.now(),name:body.name,email:body.email,password:body.password};
    users.push(newUser);
    localStorage.setItem("mock_users",JSON.stringify(users));
    return {data:{token:"mock_token_"+newUser._id, user:{_id:newUser._id,name:newUser.name,email:newUser.email}}};
  }
  if (url==="/restaurants" && method==="GET") return {data:RESTAURANTS};
  const rm = url.match(/^\/restaurants\/(.+)$/);
  if (rm && method==="GET") {
    const r=RESTAURANTS.find(x=>x._id===rm[1]);
    if (!r) throw {response:{data:{message:"Not found"}}};
    return {data:r};
  }
  if (url==="/orders" && method==="POST") {
    if (!token) throw {response:{status:401}};
    const RIDERS = [
      {name:"Arjun Kumar",phone:"+91 98765 43210",rating:4.9,vehicle:"Bike • TN 01 AB 1234",avatar:"🧑‍🦱"},
      {name:"Priya Sharma",phone:"+91 87654 32109",rating:4.8,vehicle:"Bike • TN 02 CD 5678",avatar:"👩‍🦰"},
      {name:"Rahul Singh",phone:"+91 76543 21098",rating:4.7,vehicle:"Scooter • TN 03 EF 9012",avatar:"👨‍🦳"},
    ];
    const rider = RIDERS[Math.floor(Math.random()*RIDERS.length)];
    const order={_id:"o"+Date.now(),...body,status:"confirmed",rider,createdAt:new Date().toISOString()};
    ORDERS.unshift(order);
    return {data:order};
  }
  if (url==="/orders/my" && method==="GET") {
    if (!token) throw {response:{status:401}};
    return {data:ORDERS};
  }
  throw {response:{data:{message:"Not found"}}};
};

const api = {
  get:(url)=>mockResponse("GET",url,null),
  post:(url,body)=>mockResponse("POST",url,body),
  put:(url,body)=>mockResponse("PUT",url,body),
  delete:(url)=>mockResponse("DELETE",url,null),
};
export default api;