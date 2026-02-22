const products = [
{
  name: "iPhone 15 Pro",
  brand: "Apple",
  category: "Smartphones",
  description: "Apple iPhone 15 Pro with A17 Pro chip, titanium design, and advanced camera system.",
  rating: 4.8,
  totalReviews: 2543,
  totalSold: 1400,
  warranty: "1 Year Apple Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "2-4 Business Days",

  productImages: ["https://images.snapmint.com/product_assets/images/001/075/439/large/data?1744203335", "https://images.snapmint.com/product_assets/images/001/075/440/large/data?1744203339","https://images.snapmint.com/product_assets/images/001/075/441/large/data?1744203341","https://images.snapmint.com/product_assets/images/001/075/442/large/data?1744203344"],


  colors: [
    { name: "Natural Titanium", images: ["https://images.snapmint.com/product_assets/images/001/075/444/large/open-uri20250507-15496-dg8t0e?1746602132","https://images.snapmint.com/product_assets/images/001/075/445/large/open-uri20250507-15496-1gf0j1n?1746602132"] },
    { name: "Blue Titanium", images: ["https://images.snapmint.com/product_assets/images/001/075/436/large/open-uri20250507-15496-133y08a?1746602130","https://images.snapmint.com/product_assets/images/001/075/437/large/open-uri20250507-15496-1wd9oc9?1746602131"] },
    { name: "Black Titanium", images: ["https://images.snapmint.com/product_assets/images/001/075/428/large/open-uri20250507-15496-1krizt7?1746602129","https://images.snapmint.com/product_assets/images/001/075/429/large/data?1746602129"] }
  ],

  specifications: {
    display: "6.1-inch Super Retina XDR",
    processor: "A17 Pro",
    rearCamera: "48MP + 12MP + 12MP",
    battery: "Up to 23 hrs video",
    os: "iOS 17"
  },

  reviews: [
    { user: "Rahul", rating: 5, comment: "Performance beast!", date: "2025-01-12" },
    { user: "Simran", rating: 4, comment: "Camera is amazing.", date: "2025-02-01" }
  ],

  variants: [
    { color: "Natural Titanium", storage: "128GB", mrp: 134900, price: 129900, stock: 25 },
    { color: "Natural Titanium", storage: "256GB", mrp: 144900, price: 139900, stock: 18 },
    { color: "Natural Titanium", storage: "512GB", mrp: 164900, price: 159900, stock: 10 },
    { color: "Blue Titanium", storage: "256GB", mrp: 144900, price: 139900, stock: 15 },
    { color: "Black Titanium", storage: "512GB", mrp: 164900, price: 159900, stock: 8 },
  ]
},


{
  name: "Samsung Galaxy S24 Ultra",
  brand: "Samsung",
  category: "Smartphones",
  description: "Samsung flagship with 200MP camera and Snapdragon 8 Gen 3.",
  rating: 4.7,
  totalReviews: 2100,
  totalSold: 1200,
  warranty: "1 Year Samsung Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "3-5 Business Days",

  productImages: ["https://m.media-amazon.com/images/I/71yelMyyFJL._AC_SX569_.jpg","https://m.media-amazon.com/images/I/81M78G-fzTL._AC_SX569_.jpg","https://m.media-amazon.com/images/I/81cL-tAS2lL._AC_SX569_.jpg"],

  colors: [
    { name: "Titanium Gray", images: ["https://m.media-amazon.com/images/I/71-EnPs+uQL._AC_SX569_.jpg"] },
    { name: "Titanium Black", images: ["https://m.media-amazon.com/images/I/71WcjsOVOmL._AC_SX569_.jpg"] },
    { name: "Titanium Violet", images: ["https://m.media-amazon.com/images/I/71qeTVe5d1L._AC_SX569_.jpg"] },
    { name: "Titanium Yellow", images: ["https://m.media-amazon.com/images/I/51pGf9Dih1L._AC_SX569_.jpg"] }
  ],

  specifications: {
    display: "6.8-inch AMOLED 120Hz",
    processor: "Snapdragon 8 Gen 3",
    rearCamera: "200MP Quad Camera",
    battery: "5000mAh",
    os: "Android 14"
  },

  reviews: [
    { user: "Arjun", rating: 5, comment: "Best Android phone.", date: "2025-02-05" }
  ],

  variants: [
    { color: "Titanium Gray", storage: "256GB", mrp: 129999, price: 124999, stock: 20 },
    { color: "Titanium Gray", storage: "512GB", mrp: 139999, price: 134999, stock: 15 },
    { color: "Titanium Gray", storage: "1TB", mrp: 159999, price: 154999, stock: 8 },
    { color: "Titanium Black", storage: "512GB", mrp: 139999, price: 134999, stock: 12 },
    { color: "Titanium Violet", storage: "256GB", mrp: 129999, price: 124999, stock: 10 },
    { color: "Titanium Yellow", storage: "512GB", mrp: 139999, price: 134999, stock: 9 }
  ]
},


{
  name: "OnePlus 12",
  brand: "OnePlus",
  category: "Smartphones",
  description: "Flagship killer with Snapdragon 8 Gen 3 and 5400mAh battery.",
  rating: 4.6,
  totalReviews: 1500,
  totalSold: 900,
  warranty: "1 Year OnePlus Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "2-4 Business Days",

  productImages: ["https://m.media-amazon.com/images/I/81RZHSigxQL._AC_SX569_.jpg","https://m.media-amazon.com/images/I/61Sru-13o8L._AC_SX569_.jpg","https://m.media-amazon.com/images/I/61TsuQvqJ5L._AC_SX569_.jpg"],

  colors: [
    { name: "Flowy Emerald", images: ["https://images.snapmint.com/product_assets/images/001/075/659/large/open-uri20250507-15496-ijur3a?1746602260","https://images.snapmint.com/product_assets/images/001/075/660/large/open-uri20250507-15496-1ljf7rp?1746602261","https://images.snapmint.com/product_assets/images/001/075/661/large/open-uri20250507-15496-7kvder?1746602262"] },
    { name: "Silky Black", images: ["https://images.snapmint.com/product_assets/images/001/075/675/large/open-uri20250507-15496-gnlpva?1746602265","https://images.snapmint.com/product_assets/images/001/075/676/large/open-uri20250507-15496-1l8vcer?1746602265","https://images.snapmint.com/product_assets/images/001/075/677/large/open-uri20250507-15496-1y97hip?1746602266"] },
  ],

  specifications: {
    display: "6.82-inch AMOLED",
    processor: "Snapdragon 8 Gen 3",
    rearCamera: "50MP Sony Sensor",
    battery: "5400mAh",
    os: "OxygenOS"
  },

  reviews: [
    { user: "Karan", rating: 5, comment: "Super smooth UI.", date: "2025-01-25" }
  ],

  variants: [
    { color: "Flowy Emerald", storage: "256GB", mrp: 69999, price: 64999, stock: 30 },
    { color: "Flowy Emerald", storage: "512GB", mrp: 74999, price: 69999, stock: 20 },
    { color: "Silky Black", storage: "256GB", mrp: 69999, price: 64999, stock: 25 },
    { color: "Silky Black", storage: "512GB", mrp: 74999, price: 69999, stock: 18 },
  ]
},


{
  name: "Google Pixel 8 Pro",
  brand: "Google",
  category: "Smartphones",
  description: "AI-powered camera flagship by Google.",
  rating: 4.5,
  totalReviews: 980,
  totalSold: 520,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "3-5 Business Days",
  productImages: ["https://m.media-amazon.com/images/I/5145oAoelVL._AC_SX679_.jpg","https://m.media-amazon.com/images/I/51thzRRhApL._AC_SX679_.jpg"],
  colors: [
    { name: "Obsidian", images: ["https://m.media-amazon.com/images/I/61aRO4jJM0L._AC_SX569_.jpg","https://m.media-amazon.com/images/I/41h8X4SAG5L._AC_SX569_.jpg"] },
    { name: "Porcelain", images: ["https://m.media-amazon.com/images/I/71XEjCc4yLL._AC_SX569_.jpg"] },
    { name: "Bay Blue", images: ["https://m.media-amazon.com/images/I/610q+UV1bcL._AC_SX522_.jpg","https://m.media-amazon.com/images/I/413cwLBU-oL._AC_SY606_.jpg"] }
  ],
  specifications: {
    display: "6.7-inch OLED",
    processor: "Tensor G3",
    rearCamera: "50MP",
    battery: "5050mAh"
  },
  reviews: [
    { user: "Neha", rating: 4, comment: "Best camera phone.", date: "2025-02-02" }
  ],
  variants: [
    { color: "Obsidian", storage: "128GB", mrp: 106999, price: 99999, stock: 18 },
    { color: "Obsidian", storage: "256GB", mrp: 116999, price: 109999, stock: 12 },
    { color: "Porcelain", storage: "256GB", mrp: 116999, price: 109999, stock: 10 },
    { color: "Bay Blue", storage: "512GB", mrp: 126999, price: 119999, stock: 6 }
  ]
},

{
  name: "Xiaomi 14 Ultra",
  brand: "Xiaomi",
  category: "Smartphones",
  description: "Leica powered flagship with pro photography.",
  rating: 4.6,
  totalReviews: 640,
  totalSold: 380,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "3-5 Business Days",
  productImages: ["https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/b/0/f/-original-imagztwhfw9txybg.jpeg?q=90","https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/l/j/m/14-ultra-mzb0gfhin-xiaomi-original-imagzt8cxzgzhh2g.jpeg?q=90"],
  colors: [
    { name: "White", images: ["https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/m/i/o/14-ultra-mzb0gvnin-xiaomi-original-imagzt8cw9q2zgae.jpeg?q=90","https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/o/v/3/14-ultra-mzb0gvnin-xiaomi-original-imagzt8cc8zzhaeq.jpeg?q=90"] },
    { name: "Black", images: ["https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/y/w/s/14-ultra-mzb0gfhin-xiaomi-original-imagzt8cdy56wmzx.jpeg?q=90","https://rukminim2.flixcart.com/image/2716/2716/xif0q/mobile/s/d/y/14-ultra-mzb0gfhin-xiaomi-original-imagzt8c9es2yrrn.jpeg?q=90"] },
  ],
  specifications: {
    display: "6.73-inch AMOLED",
    processor: "Snapdragon 8 Gen 3",
    rearCamera: "50MP Leica",
    battery: "5000mAh"
  },
  reviews: [
    { user: "Aman", rating: 5, comment: "Photography beast.", date: "2025-02-10" }
  ],
  variants: [
    { color: "White", storage: "256GB", mrp: 99999, price: 94999, stock: 15 },
    { color: "White", storage: "512GB", mrp: 109999, price: 104999, stock: 12 },
    { color: "Black", storage: "512GB", mrp: 109999, price: 104999, stock: 10 },
  ]
},

{
  name: "Vivo X100 Pro",
  brand: "Vivo",
  category: "Smartphones",
  description: "ZEISS co-engineered professional camera smartphone.",
  rating: 4.5,
  totalReviews: 720,
  totalSold: 410,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "2-4 Business Days",
  productImages: ["https://m.media-amazon.com/images/I/61kajz6i6DL._SX522_.jpg"],
  colors: [
    { name: "Asteroid Black", images: ["https://m.media-amazon.com/images/I/41pml780BoL._SY300_SX300_QL70_FMwebp_.jpg","https://m.media-amazon.com/images/I/71MQqcYX-VL._SX679_.jpg","https://m.media-amazon.com/images/I/61RRiMC-76L._SX522_.jpg"] },
  ],
  specifications: {
    display: "6.78-inch AMOLED",
    processor: "Dimensity 9300",
    rearCamera: "50MP ZEISS",
    battery: "5400mAh"
  },
  reviews: [
    { user: "Priya", rating: 5, comment: "Portrait shots are insane.", date: "2025-01-30" }
  ],
  variants: [
    { color: "Asteroid Black", storage: "256GB", mrp: 89999, price: 84999, stock: 20 },
    { color: "Asteroid Black", storage: "512GB", mrp: 94999, price: 89999, stock: 12 },
  ]
},

{
  name: "Realme GT 6",
  brand: "Realme",
  category: "Smartphones",
  description: "Powerful mid-range flagship with fast charging.",
  rating: 4.4,
  totalReviews: 560,
  totalSold: 430,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "2-4 Business Days",
  productImages: ["https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/e/w/a/-original-imah26hp6hrph5uu.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/y/a/q/-original-imah26hpfz3v9zhh.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/d/b/v/-original-imah26hppkvu6bfu.jpeg?q=90"],
  colors: [
    { name: "Razor Green", images: ["https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/m/1/7/gt-6-rmx3851-realme-original-imah2y7ewhzjpfhd.jpeg?q=90"] },
    { name: "Fluid Silver", images: ["https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/l/i/a/-original-imah2y7hazjdbrzh.jpeg?q=90"] }
  ],
  specifications: {
    display: "6.74-inch AMOLED",
    processor: "Snapdragon 8s Gen 3",
    battery: "5500mAh"
  },
  reviews: [
    { user: "Deepak", rating: 4, comment: "Very good performance.", date: "2025-02-03" }
  ],
  variants: [
    { color: "Razor Green", storage: "256GB", mrp: 45999, price: 41999, stock: 35 },
    { color: "Fluid Silver", storage: "512GB", mrp: 50999, price: 46999, stock: 20 }
  ]
},

{
  name: "Nothing Phone (2)",
  brand: "Nothing",
  category: "Smartphones",
  description: "Unique Glyph interface smartphone.",
  rating: 4.3,
  totalReviews: 900,
  totalSold: 500,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "3-5 Business Days",
  productImages: ["https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/l/0/o/-original-imagrdefhdayvnn6.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/d/t/r/-original-imagrdefb6a5gaqw.jpeg?q=90"],
  colors: [
    { name: "White", images: ["https://m.media-amazon.com/images/I/71hsuRTQ29L._AC_SX522_.jpg","https://m.media-amazon.com/images/I/71jbSIkMQxL._AC_SY606_.jpg","https://m.media-amazon.com/images/I/61ByXr1ZRJL._AC_SY606_.jpg"] },
    { name: "Dark Gray", images: ["https://m.media-amazon.com/images/I/71x5ntU43-L._AC_SX522_.jpg","https://m.media-amazon.com/images/I/A1uTf1ucbkL._AC_SX569_.jpg","https://m.media-amazon.com/images/I/71r69j9T+sL._AC_SY606_.jpg"] }
  ],
  specifications: {
    display: "6.7-inch AMOLED",
    processor: "Snapdragon 8+ Gen 1",
    battery: "4700mAh"
  },
  reviews: [
    { user: "Rohit", rating: 4, comment: "Design is unique.", date: "2025-01-20" }
  ],
  variants: [
    {color: "White", storage: "128GB", mrp: 44999, price: 39999, stock: 30 },
    { color: "White", storage: "256GB", mrp: 49999, price: 44999, stock: 20 },
    { color: "Dark Gray", storage: "256GB", mrp: 49999, price: 44999, stock: 18 }
  ]
},

{
  name: "Motorola Edge 50 Pro",
  brand: "Motorola",
  category: "Smartphones",
  description: "Curved pOLED display and clean Android experience.",
  rating: 4.4,
  totalReviews: 480,
  totalSold: 260,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "2-4 Business Days",
  productImages: ["https://m.media-amazon.com/images/I/71IGEppwnIL._AC_SX569_.jpg"],
  colors: [
    { name: "Moonlight Pearl", images: ["https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/y/a/d/-original-imagzhspdmx4egff.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/xif0q/mobile/i/3/c/-original-imagzhsp3dumtj3x.jpeg?q=90"] },
    { name: "Black Beauty", images: ["https://m.media-amazon.com/images/I/71lh15rzzGL._AC_SX466_.jpg","https://m.media-amazon.com/images/I/51+CGIl98FL._AC_SX569_.jpg","https://m.media-amazon.com/images/I/41+ZnqTqefL._AC_SX569_.jpg"] }
  ],
  specifications: {
    display: "6.7-inch pOLED",
    processor: "Snapdragon 7 Gen 3",
    battery: "4500mAh"
  },
  reviews: [
    { user: "Anjali", rating: 4, comment: "Smooth UI.", date: "2025-02-08" }
  ],
  variants: [
    { color: "Moonlight Pearl", storage: "256GB", mrp: 34999, price: 31999, stock: 22 },
    { color: "Black Beauty", storage: "512GB", mrp: 39999, price: 36999, stock: 12 }
  ]
},

{
  name: "Asus ROG Phone 7",
  brand: "Asus",
  category: "Gaming Smartphones",
  description: "Ultimate gaming smartphone with 165Hz display.",
  rating: 4.9,
  totalReviews: 720,
  totalSold: 390,
  warranty: "1 Year Warranty",
  returnPolicy: "7 Days Replacement",
  deliveryTime: "3-5 Business Days",
  productImages: ["https://rukminim2.flixcart.com/image/1358/1358/joynde80/mobile/b/r/s/asus-rog-zs602kl-1a002in-original-imafbb7vtmg7w7sk.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/joynde80/mobile/b/r/s/asus-rog-zs602kl-1a002in-original-imafbb7u2trax5w4.jpeg?q=90"],
  colors: [
    { name: "Phantom Black", images: ["https://rukminim2.flixcart.com/image/1358/1358/joynde80/mobile/b/r/s/asus-rog-zs602kl-1a002in-original-imafbb7yxwncqppd.jpeg?q=90","https://rukminim2.flixcart.com/image/1358/1358/joynde80/mobile/b/r/s/asus-rog-zs602kl-1a002in-original-imafbb7unvpbgzbr.jpeg?q=90"] },
  ],
  specifications: {
    display: "6.78-inch AMOLED 165Hz",
    processor: "Snapdragon 8 Gen 2",
    battery: "6000mAh"
  },
  reviews: [
    { user: "Yash", rating: 5, comment: "Best gaming phone ever.", date: "2025-02-11" }
  ],
  variants: [
    { color: "Phantom Black", storage: "512GB", mrp: 89999, price: 84999, stock: 14 },
  ]
}

];

module.exports = products;