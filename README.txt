VIHAALAYAM static website
=========================
Open index.html in a browser to view the site. No server or build step needed.

Pages
  index.html     Home
  products.html  Collection (product list)
  product.html   Product detail (opened from the list, e.g. product.html?code=VHL001)
  about.html     About us
  contact.html   Contact us

How to add or edit sarees
  Open js/products.js. Each saree is one block: code, name, price, colours,
  images, description and details. Copy a block to add a new saree.
  Put the photos in images/products/ and list the file names in "images".

WhatsApp number
  Set in js/products.js (WHATSAPP_NUMBER) and in the footer/contact links
  of the HTML pages (search for 919361887251).

To replace before launch
  - Sarees VHL002 to VHL008 use sample drawings. Replace with real photos.
  - Email, location and opening hours on contact.html are placeholders.
  - Hosting: upload the whole folder to Netlify, GitHub Pages, or any web host.

Update: Collection menu and colour photos
  - Collection has a dropdown: Sarees collection (products.html) and
    Nightees collection (nightees.html).
  - To show a product on the Nightees page, add  type: "nightie",  to it in
    js/products.js. Products without a type are sarees.
  - Clicking a colour changes the main photo. By default colour 1 = photo 1,
    colour 2 = photo 2, etc. To set it yourself add to the product:
      colourImages: { "Olive Green": "VHL002-2.jpeg" },

Update: search, pagination, WhatsApp text, clean URLs
  - Search bar on Home, Sarees and Nighties pages (name, product code, colour, fabric).
  - Collection pages show 20 products per page, then page numbers.
  - The sticky WhatsApp button opens a chat with a ready-made greeting.
    Change the text in js/products.js (WA_DEFAULT_TEXT) and in the HTML
    links that start with https://wa.me/919361887251?text=
  - Clean URLs: links are /about, /contact, /products, /nighties, /product?code=VHL001.
      Netlify, GitHub Pages, Cloudflare Pages: works automatically.
      Apache / cPanel hosting: keep the .htaccess file in the folder.
      Vercel: keep vercel.json.
    Opening the files directly from your computer still works.

Update: home page sections + shared header/footer
  - Header and footer now live in ONE file: js/layout.js. Change the menu, footer
    links or text there and every page updates. Each page has
    <body data-page="..."> so the current menu item is highlighted.
  - Shop name, WhatsApp number, phone display and the default WhatsApp message
    are in js/config.js (change once, used everywhere).
  - Home page: "Our collections" (circles built automatically from each product's
    category) and "Shop by budget" (Under 1000 / 2000 / 3000).
      * Budgets: edit BUDGETS in js/products.js, e.g. [500, 1000, 2000, 3000].
      * Category photo: by default the first product's photo. To choose one, add
        to CATEGORY_IMAGES in js/products.js:  "Cotton": "VHL001-1.jpeg"
      * Links: products?cat=Cotton  and  products?max=2000
  - Things that still live inside each page's <head>: page title, favicon, fonts.
