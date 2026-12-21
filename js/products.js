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


/* Shop name, WhatsApp number and the default WhatsApp message are in js/config.js */

/* Optional: choose the photo for a category circle on the home page.
   Example:  "Cotton": "VHL001-1.jpeg"   (otherwise the first product's photo is used) */
const CATEGORY_IMAGES = {};

/* Shop by budget on the home page: add or remove amounts as you like */
const BUDGETS = [1000, 2000, 3000];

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
    colours: ["Olive Green"],
    images: ["VHL002-2.jpeg"],
    description: "A soft, breathable mul cotton saree featuring playful black panda block prints and delicate pallu tassels. Made for effortless daily wear, casual outings, and all-day comfort.",
    details: { Fabric: "Mul Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Cute Panda", Care: "Dry clean only", Occasion: "Daily Wear" }
  },
  {
    code: "VHL028",
    name: "Palanquin Motif Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Purple"],
    images: ["VHL028.jpeg"],
    description: "A lustrous purple soft silk saree detailed with gold zari palanquin motifs, a subtle border, and vibrant green-and-magenta pallu tassels. Ideal for weddings, festive ceremonies, and grand celebrations.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Palanquin Zari Motifs & Tassels", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL023",
    name: "Peacock Zari Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Rust"],
    images: ["VHL023.jpeg"],
    description: "A rust-toned soft silk saree woven with fine metallic stripes and a contrasting green pallu featuring a rich peacock zari motif. Crafted for festive gatherings, pujas, and traditional occasions.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Stripes & Peacock Zari", Care: "Dry clean only", Occasion: "Festive & Traditional" }
  },
  {
    code: "VHL024",
    name: "Paisley Brocade Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Navy"],
    images: ["VHL024.jpeg"],
    description: "A deep navy soft silk saree adorned with gold zari paisley buttis, an ornate magenta brocade border, and matching tassels. Designed for receptions, weddings, and evening celebrations.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Paisley Buttis & Brocade Border", Care: "Dry clean only", Occasion: "Wedding & Reception" }
  },
  {
    code: "VHL025",
    name: "Floral Brocade Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Olive"],
    images: ["VHL025.jpeg"],
    description: "An olive soft silk saree accented with floral zari motifs, a wide purple brocade border, and layered tassels. Great for family functions, festive wear, and traditional events.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Buttis & Brocade Border", Care: "Dry clean only", Occasion: "Festive & Wedding" }
  },
  {
    code: "VHL026",
    name: "Doli Motif Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Olive"],
    images: ["VHL026.jpeg"],
    description: "An olive soft silk saree featuring intricate gold zari doli motifs, a magenta zari border, and green-and-magenta tassels. Made for bridal trousseaus, pujas, and festive occasions.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Doli Zari Motifs & Tassels", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL027",
    name: "Floral Butti Soft Silk Saree",
    category: "Soft silk",
    price: 2000, 
    colours: ["Amber"],
    images: ["VHL027.jpeg"],
    description: "A warm amber soft silk saree finished with delicate floral zari buttis, a detailed magenta border, and matching tassels. Suitable for auspicious ceremonies, weddings, and festive outings.",
    details: { Fabric: "Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Buttis & Zari Border", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL014",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Copper Brown"],
    images: ["VHL014.jpeg"],
    description: "A rich copper-brown Kanchi soft silk saree accented with gold zari leaf motifs and a contrasting purple zari border. Designed for festive gatherings, weddings, and traditional celebrations.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Gold Zari Leaf Buttis", Care: "Dry clean only", Occasion: "Festive & Wedding" }
  },
  {
    code: "VHL015",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Mauve"],
    images: ["VHL015.jpeg"],
    description: "An elegant mauve Kanchi soft silk saree featuring subtle gold zari motifs and a bold crimson-red paisley zari border. Ideal for family functions, receptions, and festive wear.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari Buttis & Paisley Border", Care: "Dry clean only", Occasion: "Festive & Wedding" }
  },
  {
    code: "VHL016",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Champagne Gold"],
    images: ["VHL016.jpeg"],
    description: "A luminous champagne-gold Kanchi soft silk saree with floral zari buttis and a striking crimson-red mango-paisley border. Crafted for weddings, pujas, and special occasions.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Zari Buttis & Border", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL017",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Olive Green"],
    images: ["VHL017.jpeg"],
    description: "A textured olive-green Kanchi soft silk saree with subtle vertical weave lines, square zari motifs, and a wide purple temple-inspired zari border. Great for traditional ceremonies and festive outings.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Square Zari Motifs & Border", Care: "Dry clean only", Occasion: "Festive & Traditional" }
  },
  {
    code: "VHL018",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Jet Black"],
    images: ["VHL018.jpeg"],
    description: "A classic black Kanchi soft silk saree finished with delicate gold tree buttis and a vivid red zari border. Made for evening events, receptions, and timeless festive styling.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari Buttis & Border", Care: "Dry clean only", Occasion: "Party & Festive" }
  },
  {
    code: "VHL019",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Emerald Green"],
    images: ["VHL019.jpeg"],
    description: "A vibrant emerald-green Kanchi soft silk saree paired with small floral zari buttis and a rich red paisley zari border. Suitable for weddings, pujas, and celebratory gatherings.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Zari Buttis & Border", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL020",
    name: "Vegan Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Maroon"],
    images: ["VHL020.jpeg"],
    description: "A deep maroon Kanchi soft silk saree adorned with woven floral buttis and a detailed red floral-zari border. Designed for auspicious ceremonies, weddings, and festive occasions.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Zari Buttis & Border", Care: "Dry clean only", Occasion: "Wedding & Festive" }
  },
  {
    code: "VHL021",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Forest Green"],
    images: ["VHL021.jpeg"],
    description: "A traditional forest-green Kanchi soft silk saree featuring classic floral buttis and a dense red-and-gold zari border. Ideal for temple visits, weddings, and family celebrations.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari Buttis & Brocade Border", Care: "Dry clean only", Occasion: "Wedding & Traditional" }
  },
  {
    code: "VHL022",
    name: "Kanchi Soft Silk Saree",
    category: "Kanchi Soft silk",
    price: 3000, 
    colours: ["Antique Olive"],
    images: ["VHL022.jpeg"],
    description: "A monochromatic antique-olive Kanchi soft silk saree with subtle floral motifs and a wide herringbone-patterned gold zari border. Great for understated festive and evening wear.",
    details: { Fabric: "Kanchi Soft Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari Buttis & Herringbone Border", Care: "Dry clean only", Occasion: "Festive & Evening" }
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
    code: "VHL029", // TODO: update code if needed
    name: "Floral Scallop Linen Cotton Saree",
    category: "Linen Cotton",
    price: 849, // TODO: update price
    colours: ["Peach"],
    images: ["VHL029.jpeg"],
    description: "A soft peach linen cotton saree adorned with vibrant red floral prints, vertical striped accents, and a delicate gold-edged scalloped border. Ideal for daytime gatherings, casual outings, and breezy festive wear.",
    details: { Fabric: "Linen Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Print & Scallop Border", Care: "Dry clean only", Occasion: "Casual & Festive" }
  },
  {
    code: "VHL030", // TODO: update code if needed
    name: "Mirror Work Linen Cotton Saree",
    category: "Linen Cotton",
    price: 849, // TODO: update price
    colours: ["Olive"],
    images: ["VHL030.jpeg"],
    description: "A breezy olive-green linen cotton saree embellished with dainty black-threaded mirror buttis and a striking black scalloped border. Made for effortless office wear, casual events, and understated festive styling.",
    details: { Fabric: "Linen Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Mirror Work & Scallop Border", Care: "Dry clean only", Occasion: "Daily & Casual Wear" }
  },
  {
    code: "VHL031", // TODO: update code if needed
    name: "Parrot Leaf Linen Cotton Saree",
    category: "Linen Cotton",
    price: 849, // TODO: update price
    colours: ["Magenta"],
    images: ["VHL031.jpeg"],
    description: "A vibrant magenta linen cotton saree featuring hand-painted style parrot and green leaf motifs accented with subtle stitched outlines and a matching scalloped border. Crafted for daytime functions and artistic casual wear.",
    details: { Fabric: "Linen Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Parrot & Leaf Print with Scallop Border", Care: "Dry clean only", Occasion: "Casual & Festive" }
  },
  {
    code: "VHL032", // TODO: update code if needed
    name: "Striped Floral Linen Cotton Saree",
    category: "Linen Cotton",
    price: 849, // TODO: update price
    colours: ["Pink"],
    images: ["VHL032.jpeg"],
    description: "A blush-pink linen cotton saree blending soft vertical ikat-inspired stripes with bold floral prints and a pink stitched scalloped border. Great for summer outings, office wear, and relaxed celebrations.",
    details: { Fabric: "Linen Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Stripes, Floral Print & Scallop Border", Care: "Dry clean only", Occasion: "Casual & Office Wear" }
  },
  {
    code: "VHL033",
    name: "Zari Border Mul Cotton Saree",
    category: "Cotton",
    price: 699, // TODO: update price
    colours: ["Cream"],
    images: ["VHL033.jpeg"],
    description: "A soft, breathable cream mul cotton saree featuring a vibrant magenta and teal woven border with gold zari peacock and floral motifs, finished with matching tassels. Perfect for festive gatherings, traditional pujas, and comfortable all-day wear.",
    details: { Fabric: "Mul Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Zari Border & Tassels", Care: "Dry clean only", Occasion: "Festive & Traditional" }
  },
  {
    code: "VHL034",
    name: "Kalamkari Cotton Saree",
    category: "Cotton",
    price: 799, // TODO: update price
    colours: ["Indigo Blue"],
    images: ["VHL034.jpeg"],
    description: "A soft, breathable indigo-blue cotton saree featuring traditional Kalamkari-style deer, floral, and leaf prints in mustard and cream, accented with a printed border and paired with a cream patterned blouse piece. Ideal for daily wear, office styling, and casual outings.",
    details: { Fabric: "Cotton", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Kalamkari Print", Care: "Dry clean only", Occasion: "Daily & Casual Wear" }
  },
  {
    code: "VHL035",
    name: "Beaded Tissue Designer Saree",
    category: "Designer Saree",
    price: 799, // TODO: update price
    colours: ["Ivory"],
    images: ["VHL035.jpeg"],
    description: "A shimmering ivory designer saree crafted from textured tissue-like fabric, accented with vertical rows of delicate gold bead and cutdana work and finished with soft matching tassels. Ideal for receptions, cocktail evenings, and festive celebrations.",
    details: { Fabric: "Crushed Tissue", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Beaded Stripes & Tassels", Care: "Dry clean only", Occasion: "Party & Festive" }
  },
  {
    code: "VHL036",
    name: "Mirror Work Crushed Designer Saree",
    category: "Designer Saree",
    price: 799, // TODO: update price
    colours: ["Chocolate Brown"],
    images: ["VHL036.jpeg"],
    description: "A rich chocolate-brown designer saree with a subtle crushed texture, dotted with dainty mirror buttis and finished with matching pallu tassels. Great for evening gatherings, festive wear, and understated party styling.",
    details: { Fabric: "Crushed Cotton Blend", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Mirror Buttis & Tassels", Care: "Dry clean only", Occasion: "Party & Festive" }
  },
  {
    code: "VHL037",
    name: "Floral Zari Cotton Silk Saree",
    category: "Cotton Silk",
    price: 850, // TODO: update price
    colours: ["Navy Blue"],
    images: ["VHL037.jpeg"],
    description: "A refined navy-blue cotton silk saree with a subtle slub texture, woven silver floral buttis, a sleek gold zari border, and a contrasting ivory pallu finished with blue and gold patterns and navy tassels. Ideal for festive gatherings, office celebrations, and daytime events.",
    details: { Fabric: "Cotton Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Zari Buttis & Tassels", Care: "Dry clean only", Occasion: "Festive & Traditional" }
  },
  {
    code: "VHL038",
    name: "Floral Zari Contrast Cotton Silk Saree",
    category: "Cotton Silk",
    price: 850, // TODO: update price
    colours: ["Purple"],
    images: ["VHL038.jpeg"],
    description: "A vibrant purple cotton silk saree featuring a soft slub weave, woven silver floral buttis, a subtle zari border, and a striking turquoise-blue pallu with gold-and-blue stripes and royal-blue tassels. Crafted for pujas, family functions, and festive occasions.",
    details: { Fabric: "Cotton Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Floral Zari Buttis & Contrast Pallu", Care: "Dry clean only", Occasion: "Festive & Traditional" }
  },
  {
    code: "VHL039",
    name: "Tree Zari Border Silk Saree",
    category: "Silk",
    price: 999, 
    colours: ["Teal"],
    images: ["VHL039.jpeg"],
    description: "A lustrous teal silk saree featuring a clean body with subtle natural slub texture and a striking gold zari border woven with tree, floral, and scalloped motifs. Ideal for festive gatherings, weddings, and traditional celebrations.",
    details: { Fabric: "Silk", Length: "5.5 m saree + 0.9 m blouse piece", Work: "Tree Zari Border", Care: "Dry clean only", Occasion: "Festive & Wedding" }
  },
  {
    code: "VHL013",
    type: "nightie",
    name: "Pure Cotton Piping Neck Nighty",
    category: "Cotton Nighties",
    price: 340,
   colours: ["Mustard Orange"],
    images: ["VHL013-1.jpeg"],
    description: "A soft pure cotton nighty featuring a stylish square-cut yoke with contrast piping, front placket, and comfortable prints. Breathable and gentle on the skin for all-day loungewear and restful sleep.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Floral & batik prints with contrast neckline piping", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  },
   {
    code: "VHL013-2",
    type: "nightie",
    name: "Pure Cotton Piping Neck Nighty",
    category: "Cotton Nighties",
    price: 340,
   colours: [ "Olive Green"],
    images: ["VHL013-2.jpeg"],
    description: "A soft pure cotton nighty featuring a stylish square-cut yoke with contrast piping, front placket, and comfortable prints. Breathable and gentle on the skin for all-day loungewear and restful sleep.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Floral & batik prints with contrast neckline piping", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  },
   {
    code: "VHL013-3",
    type: "nightie",
    name: "Pure Cotton Piping Neck Nighty",
    category: "Cotton Nighties",
    price: 340,
   colours: ["Maroon"],
    images: ["VHL013-3.jpeg"],
    description: "A soft pure cotton nighty featuring a stylish square-cut yoke with contrast piping, front placket, and comfortable prints. Breathable and gentle on the skin for all-day loungewear and restful sleep.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Floral & batik prints with contrast neckline piping", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  },
  {
    code: "VHL013-4",
    type: "nightie",
    name: "Pure Cotton Zip Neck Nighty",
    category: "Cotton Nighties",
    price: 300,
    colours: ["Magenta"],
    images: ["VHL013-4.jpeg"],
    description: "A soft pure cotton zip nighty featuring a convenient front zipper placket, comfortable neck cut, and large floral prints in blush pink and brown. Breathable and gentle on the skin for everyday loungewear and restful sleep.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Front zip placket with floral prints", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  },
  {
    code: "VHL013-5",
    type: "nightie",
    name: "Pure Cotton Zip Neck Nighty",
    category: "Cotton Nighties",
    price: 300,
    colours: ["Forest Green"],
    images: ["VHL013-5.jpeg"],
    description: "A soft pure cotton zip nighty designed with a practical front zipper placket and all-over red-and-white floral polka prints. Lightweight and easy to wear for home lounging and comfortable nights.",
    details: { Fabric: "100% Pure Cotton", Length: "XXL (56 & 58 inches length)", Work: "Front zip placket with floral polka prints", Care: "Machine wash or gentle hand wash", Occasion: "Nightwear, daily home loungewear" }
  },
];

const formatPrice = (n) => "₹" + n.toLocaleString("en-IN");
const imgPath = (file) => "images/products/" + file;

/* ---------- shared helpers (search, cards, WhatsApp) ---------- */

// Search by name, product code, colour (and fabric/category). Every word typed must match.
function matchesQuery(p, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = [p.name, p.code, p.category, ...p.colours].join(" ").toLowerCase();
  return words.every((w) => hay.includes(w));
}

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function productCard(p) {
  const n = p.colours.length;
  return `
  <a class="card" href="product?code=${p.code}">
    <div class="card-img"><img src="${imgPath(p.images[0])}" alt="${escapeHtml(p.name)}" loading="lazy"></div>
    <div class="card-body">
      <h3>${escapeHtml(p.name)}</h3>
      <p class="meta">${escapeHtml(p.category)} · ${n} ${n === 1 ? "colour" : "colours"}</p>
      <p class="price">${formatPrice(p.price)}</p>
    </div>
  </a>`;
}

const SEARCH_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
