/**
 * ============================================================================
 * ZEQUENZ OFFICIAL NOTEBOOK CATALOG & ASSETS CONFIG (notebooks-config.js)
 * ============================================================================
 * ข้อมูลสมุดจริงจาก https://www.zequenz.com/ ทั้ง 8 คอลเลกชันหลัก
 * รูปปกทุกเล่มถูกครอปให้พอดีสัดส่วนจริง (A5 / B5 / B6 / A5 Slim) ไว้ใน ./images/
 */

window.BOOK_GIFT_CONFIG = {
  brand: {
    name: "ZEQUENZ",
    subtitle: "The Ultimate Masterpiece Roll-Up Journal",
    url: "https://www.zequenz.com/",
    logoUrl: "./images/zequenz-logo-black.svg"
  },

  notebookPresets: [
    {
      id: "zq-signature-red",
      shortLabel: "Signature · Red",
      title: "ZEQUENZ Signature Classic — Red",
      author: "A5 · 400 Pages · Ruled · 360° Roll-Up Journal",
      price: "750฿",
      aspect: 0.698,
      spineColor: "#9c141f",
      spineTextColor: "#ffffff",
      clothColor: "#a81622",
      foilColor: "#f7e4c6",
      coverUrl: "./images/zq-signature-red.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-signature-classic/?attribute_pa_size=a5&attribute_pa_color=red&attribute_pa_sheet-style=ruled",
      sampleStyle: "linen-gold"
    },
    {
      id: "zq-color-twilight",
      shortLabel: "The Color · Twilight",
      title: "ZEQUENZ The Color Classic — Twilight",
      author: "A5 · Ruled · 360° Curved Binding · Magnetic Bookmark",
      price: "820฿",
      aspect: 0.694,
      spineColor: "#232046",
      spineTextColor: "#f3f1fa",
      clothColor: "#232046",
      foilColor: "#e2ddf2",
      coverUrl: "./images/zq-color-twilight.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-the-color-classic/?attribute_pa_size=a5&attribute_pa_color=twilight&attribute_pa_sheet-style=ruled",
      sampleStyle: "linen-gold"
    },
    {
      id: "zq-color-beam",
      shortLabel: "Color Lite · Beam",
      title: "ZEQUENZ The Color Lite — Beam",
      author: "B5 · Dotted · 80gsm Cream Acid-Free · 360° Binding",
      price: "815฿",
      aspect: 0.750,
      spineColor: "#e23c19",
      spineTextColor: "#ffffff",
      clothColor: "#f1411c",
      foilColor: "#fff1eb",
      coverUrl: "./images/zq-color-beam.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-the-color/?attribute_pa_size=b5&attribute_pa_color=beam&attribute_pa_sheet-style=dotted",
      sampleStyle: "linen-gold"
    },
    {
      id: "zq-cork-natural",
      shortLabel: "Cork · Natural",
      title: "ZEQUENZ Cork Classic — Natural",
      author: "A5 · 320 Pages · Natural Cork Cover · 360° Binding",
      price: "865฿",
      aspect: 0.703,
      spineColor: "#9c7c5a",
      spineTextColor: "#fff8ee",
      clothColor: "#c29e78",
      foilColor: "#2b241d",
      coverUrl: "./images/zq-cork-natural.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-cork/?attribute_pa_size=a5&attribute_pa_color=natural-b&attribute_pa_sheet-style=ruled",
      sampleStyle: "botanical"
    },
    {
      id: "zq-air-blue",
      shortLabel: "Air · Blue",
      title: "ZEQUENZ Air — Blue",
      author: "A5 · 400 Pages · Dotted · Perforated PU Cover",
      price: "690฿",
      aspect: 0.696,
      spineColor: "#1b4989",
      spineTextColor: "#f2f7ff",
      clothColor: "#1b4989",
      foilColor: "#dce9fa",
      coverUrl: "./images/zq-air-blue.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-air/?attribute_pa_size=a5&attribute_pa_color=blue",
      sampleStyle: "linen-gold"
    },
    {
      id: "zq-pop-purple",
      shortLabel: "Pop · Purple Rain",
      title: "ZEQUENZ Pop — Purple Rain",
      author: "B6 · 120 Pages · Ruled · ECO PU Cover",
      price: "325฿",
      aspect: 0.710,
      spineColor: "#9f8cb9",
      spineTextColor: "#ffffff",
      clothColor: "#c5b4dc",
      foilColor: "#3a2b52",
      coverUrl: "./images/zq-pop-purple.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-pop/?attribute_pa_sheet-style=ruled&attribute_pa_color=purple-rain",
      sampleStyle: "terracotta"
    },
    {
      id: "zq-duo-arctic",
      shortLabel: "Duo+ · Arctic Sky",
      title: "ZEQUENZ Duo+ — Arctic Sky",
      author: "A5 · 320 Pages · Blank + Squared Dual Paper",
      price: "830฿",
      aspect: 0.707,
      spineColor: "#cfd2cd",
      spineTextColor: "#1e1f22",
      clothColor: "#e6e8e4",
      foilColor: "#222428",
      coverUrl: "./images/zq-duo-arctic.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-duo/?attribute_pa_size=a5&attribute_pa_color=arctic-sky&attribute_pa_sheet-style=blank-squared",
      sampleStyle: "linen-gold"
    },
    {
      id: "zq-galaxy-blue",
      shortLabel: "Galaxy · Space Blue",
      title: "ZEQUENZ Galaxy New Era — Space Blue",
      author: "A5 Slim · 256 Pages · Squared · Shimmer PU Cover",
      price: "730฿",
      aspect: 0.609,
      spineColor: "#132b52",
      spineTextColor: "#e6effc",
      clothColor: "#132b52",
      foilColor: "#d9e6fa",
      coverUrl: "./images/zq-galaxy-blue.jpg",
      productUrl: "https://www.zequenz.com/product/zequenz-galaxy-new-era/?attribute_pa_size=a5&attribute_pa_color=space-blue&attribute_pa_sheet-style=squared",
      sampleStyle: "celestial"
    }
  ],

  papers: [
    { id: "cherries", name: "Cherries", base: "#faf0e0" },
    { id: "gingham-green", name: "Green gingham", base: "#c9df92" },
    { id: "gingham-red", name: "Red gingham", base: "#f3a189" },
    { id: "candy-stripes", name: "Candy stripes", base: "#f8a3a3" },
    { id: "gold-stars", name: "Gold stars", base: "#1f7b38" }
  ],

  ribbons: [
    { id: "sage-satin", name: "Sage satin", type: "satin", color: "#97b485", edge: "#adc69d", dark: "#6f8e5e" },
    { id: "cream-satin", name: "Cream satin", type: "satin", color: "#f1ebd9", edge: "#fbf8ef", dark: "#cbc2ac" },
    { id: "blush-satin", name: "Blush satin", type: "satin", color: "#ebaab5", edge: "#f6c6cf", dark: "#c47e8b" },
    { id: "cherry-satin", name: "Cherry satin", type: "satin", color: "#c53a3a", edge: "#df6262", dark: "#8f2222" },
    { id: "navy-satin", name: "Navy satin", type: "satin", color: "#2d3c63", edge: "#4a5d8c", dark: "#1b2540" },
    { id: "gingham-green-rib", name: "Green gingham ribbon", type: "gingham", color: "#76a26c", light: "#eef4ea" },
    { id: "gingham-red-rib", name: "Red gingham ribbon", type: "gingham", color: "#d46666", light: "#fbf0f0" },
    { id: "bakers-twine", name: "Baker’s twine", type: "twine-stripe", color: "#cc3737", light: "#faf6f0" },
    { id: "jute-twine", name: "Jute twine", type: "twine-jute", color: "#b69668", light: "#d7bc91" }
  ],

  stickers: [
    { id: "gold-star", name: "Gold star" },
    { id: "heart", name: "Heart" },
    { id: "toast", name: "Toast" },
    { id: "pancakes", name: "Pancakes" },
    { id: "strawberry", name: "Strawberry" },
    { id: "cherries", name: "Cherries" },
    { id: "flower-seal", name: "Flower seal" },
    { id: "stamp", name: "Book Post" },
    { id: "read-me", name: "Read me" },
    { id: "forget-me-not", name: "Forget-me-not" },
    { id: "plumeria", name: "Plumeria" },
    { id: "hibiscus", name: "Hibiscus" },
    { id: "lily", name: "Lily" }
  ]
};
