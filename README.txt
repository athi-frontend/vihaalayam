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
