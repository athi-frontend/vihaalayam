/* =========================================================
   VIHAALAYAM – product catalogue & shop settings
   Edit this file to add / change products and prices.
   Put photos in images/products/ and list the file names
   in the "images" array (first image is the cover photo).

   COLOUR PHOTOS: when a customer clicks a colour, the big photo changes.
   By default colour 1 uses photo 1, colour 2 uses photo 2, and so on.
   To choose yourself, add to a product (colour name must match exactly):
     colourImages: { "Olive Green": "VHL002-2.jpeg", "Light Blue": "VHL002-3.jpeg" },

   NIGHTEES: add  type: "nightie",  to a product to show it on the
   Nightees collection page. Products without a type are sarees.
   ========================================================= */

const WHATSAPP_NUMBER = "919361887251"; // country code 91 + number
const SHOP_NAME = "VIHAALAYAM";

const PRODUCTS = [
  {
    code: "VHL001",
    name: "Pure Chettinadu Cotton Saree",
    category: "Cotton",
    price: 1200,
    colours: ["Marron", "Rust Brown with a Maroon", "Red with Maroon Border"],
    images: ["VHL001-1.jpeg", "VHL001-2.jpeg", "VHL001-3.jpeg"],
    description: "A Pure Chettinadu Cotton saree with elegand border. Light to drape and rich in the light. ",
    details: { Fabric: "Cotton", Length: "5.5 m saree (Without Blouse)", Work: "-", Care: "Dry clean only", Occasion: "Weddings, festivals, evening events" }
  },
  {
    code: "VHL002",
    name: "Mul Cotton Saree",
    category: "Cotton",
    price: 550,
    colours: ["Baby Pink", "Olive Green", "Light Blue"],
    images: ["VHL002-1.jpeg", "VHL002-2.jpeg", "VHL002-3.jpeg"],
    description: "A soft, breathable mul cotton saree featuring playful black panda block prints and delicate pallu tassels. Made for effortless daily wear, casual outings, and all-day comfort.",
    details: { Fabric: "Mul Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Cute Panda", Care: "Dry clean only", Occasion: "Daily Wear" }
  },
  {
    code: "VHL003",
    name: "Patola Saree",
    category: "Patola",
    price: 720,
    colours: ["Black", "Purple", "Teal Green"],
    images: ["VHL003-1.jpeg", "VHL003-2.jpeg", "VHL003-3.jpeg"],
    description: "An intricate Patola-inspired saree featuring traditional geometric ikat motifs, a rich zari border, and an ornate patterned pallu. Made for festive celebrations, and special occasions.",
    details: { Fabric: "Patola Soft", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Simmer Zari Border", Care: "Dry clean only", Occasion: "Office Ethnic Wear, Casual Outing" }
  },
  {
    code: "VHL004",
    name: "Venkatagiri Jhalar Saree",
    category: "Cotton",
    price: 530,
    colours: ["Ash with Pink", "Purple with Blue", "Green with Maroon"],
    images: ["VHL004-1.jpeg", "VHL004-2.jpeg", "VHL004-3.jpeg"],
    description: "A graceful Venkatagiri Jhalar fancy saree featuring vibrant Kalamkari-inspired lotus and paisley prints, a contrast zari border, and a tasseled pallu. Made for festive gatherings, office parties, and daytime celebrations.",
    details: { Fabric: "Cotton silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "zari border", Care: "Gentle hand wash / dry clean", Occasion: "festive gatherings, office parties, daytime celebrations, and small functions" }
  },
  {
    code: "VHL005",
    name: "Tussar Soft Silk Saree",
    category: "Tussar",
    price: 980,
    colours: ["Gold", "Rose Gold"],
    images: ["VHL005-1.jpeg", "VHL005-2.jpeg"],
    description: "Soft silk in a gentle rose tone with a zari butta body and a rich pallu. Easy to pleat and drape.",
    details: { Fabric: "Tussar silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "-", Care: "Dry clean only", Occasion: "Engagements, festivals" }
  },
  {
    code: "VHL006",
    name: "Scutitra Cotton Saree",
    category: "Cotton",
    price: 900,
    colours: ["Half White", "Sky Blue", "Ash Color"],
    images: ["VHL006-1.jpeg", "VHL006-2.jpeg", "VHL006-3.jpeg"],
    description: "A Pure Linen Cotton saree with a shimmering silver tissue border and delicate floral motifs. Lightweight, breathable, and effortlessly graceful in every drape.",
    details: { Fabric: "Soft Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Embroid work", Care: "Dry clean only", Occasion: "Festivals, gatherings" }
  },
  {
    code: "VHL007",
    name: "Mysore Silk Saree",
    category: "Silk",
    price: 580,
    colours: ["Green"],
    images: ["VHL007-1.jpeg"],
    description: "A deep emerald green saree with an intricate gold zari border and vibrant traditional motifs. Soft to drape and rich in festive radianc",
    details: { Fabric: "Mysore silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "zari border", Care: "Dry clean only", Occasion: "Festivals, pooja" }
  },
  {
    code: "VHL008",
    name: "Chandrika Silk Saree",
    category: "Silk",
    price: 750,
    colours: ["Red"],
    images: ["VHL008-1.jpeg"],
    description: "A timeless emerald saree adorned with colorful folk-art weaves and a shimmering golden border. Lightweight, graceful, and perfect for festive occasions.",
    details: { Fabric: "Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Checked", Care: "Dry clean recommended", Occasion: "Parties, evening events" }
  },
  {
    code: "VHL009",
    name: "Kora silk fancy Saree",
    category: "Kora silk",
    price: 630,
    colours: ["Mustard Yellow", "Teal Blue", "Navy Blue", "Teal Blue"],
    images: ["VHL009-1.jpeg", "VHL009-2.jpeg", "VHL009-3.jpeg", "VHL009-4.jpeg"],
    description: "A vibrant Kalamkari-inspired saree with a checked weave and contrast zari border. Soft to drape and rich in festive radiance.",
    details: { Fabric: "Kora silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Kalamkari prints", Care: "Dry clean recommended", Occasion: "Parties, evening events" }
  },
  {
    code: "VHL010",
    name: "Checked Kora Silk Zari Saree",
    category: "Kora silk",
    price: 750,
    colours: ["Baby Pink", "Sea Gree", "Turquoise Blue"],
    images: ["VHL010-1.jpeg", "VHL010-2.jpeg", "VHL010-3.jpeg"],
    description: "A graceful checked Kora silk saree featuring intricate paisley zari borders, delicate woven buttas, and matching tassels. Lightweight to drape and radiant in festive light",
    details: { Fabric: "Kora silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari checks and paisley jacquard weave", Care: "Dry clean recommended", Occasion: "Festivals, weddings, evening events" }
  },
  {
    code: "VHL011",
    name: "Digital Print Linen Cotton Saree",
    category: "Linen Cotton",
    price: 500,
    colours: ["Peach Beige", "Coral Red"],
    images: ["VHL011-1.jpeg", "VHL011-2.jpeg"],
    description: "A vibrant coral peach-beige and red linen cotton saree featuring geometric cross patterns, a contrasting cream pallu, and a subtle silver zari border. Light to drape and graceful in natural light",
    details: { Fabric: "Linen cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Digital floral prints with zari border and tassels", Care: "Hand wash gently or dry clean", Occasion: "Daytime events, casual outings" }
  },
  {
    code: "VHL012",
    name: "Checked Digital Print Linen Fancy Saree",
    category: "Linen Cotton",
    price: 700,
   colours: ["Mustard Yellow & Teal", "Rani Pink & Oranged"],
    images: ["VHL012-1.jpeg", "VHL012-2.jpeg"],
    description: "A vibrant checked linen cotton saree featuring digital floral prints, delicate thread embroidery, a sleek zari border, and matching tassels. Light to drape and rich in natural light.",
    details: { Fabric: "Linen cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari checks, digital floral prints, and thread embroidery", Care: "Hand wash gently or dry clean", Occasion: "Casual wear, office wear, festive gatherings" }
  },
  {
    code: "VHL013",
    type: "nightie",
    name: "Pure Cotton Piping Neck Nighty",
    category: "Cotton Nighties",
    price: 340,
   colours: ["Mustard Orange", "Olive Green", "Maroon"],
    images: ["VHL013-1.jpeg", "VHL013-2.jpeg", "VHL013-3.jpeg"],
    description: "A soft pure cotton nighty featuring a stylish square-cut yoke with contrast piping, front placket, and comfortable prints. Breathable and gentle on the skin for all-day loungewear and restful sleep.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Floral & batik prints with contrast neckline piping", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  }
];

const formatPrice = (n) => "₹" + n.toLocaleString("en-IN");
const imgPath = (file) => "images/products/" + file;
