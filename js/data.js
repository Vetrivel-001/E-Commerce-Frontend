// ============================================================
// VR-TECH - Product Data (single source of truth)
// All pages read product information from this one file.
// ============================================================

// Category keys used everywhere in the app
const CATEGORY_KEYS = ["Mobile", "Laptop", "Watch", "Headphone", "Gadget"];

// Friendly names shown to the user
const CATEGORY_LABELS = {
    Mobile: "Mobiles",
    Laptop: "Laptops",
    Watch: "Watches",
    Headphone: "Headphones",
    Gadget: "Gadgets"
};

// Page file for each category
const CATEGORY_PAGES = {
    Mobile: "Mobiles.html",
    Laptop: "Laptops.html",
    Watch: "Watch.html",
    Headphone: "Headphones.html",
    Gadget: "Gadgets.html"
};

// Price ranges used by the price filter
const PRICE_RANGES = [
    { label: "Under ₹10,000", min: 0, max: 9999 },
    { label: "₹10,000 - ₹50,000", min: 10000, max: 50000 },
    { label: "₹50,000 - ₹1,00,000", min: 50000, max: 100000 },
    { label: "₹1,00,000 - ₹1,50,000", min: 100000, max: 150000 },
    { label: "Above ₹1,50,000", min: 150000, max: Infinity }
];

// Rating filter options
const RATING_OPTIONS = [
    { value: 4, label: "4★ and above" },
    { value: 3, label: "3★ and above" },
    { value: 2, label: "2★ and above" }
];

// All products of VR-TECH
const PRODUCTS = [
    // ---------------- Mobiles ----------------
    {
        id: 1,
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        category: "Mobile",
        price: 150999,
        oldPrice: 181950,
        oldPrice: 200000,
        rating: 4.8,
        colors: ["Titanium", "Black"],
        image: "img/M1.webp",
        gallery: ["img/M1.webp", "16pro/16pro/a1.jpg", "16pro/16pro/a2.jpg", "16pro/16pro/a3.jpg"],
        variants: ["256GB", "512GB", "1TB"],
        description: "Aerospace-grade titanium design with the powerful A17 Pro chip, a stunning Super Retina XDR display and a 48MP pro camera system.",
        specs: [
            ["Brand", "Apple"],
            ["Operating System", "iOS"],
            ["Display", "6.7 inches Super Retina XDR"],
            ["Memory", "512GB"],
            ["Battery", "4684 mAh"]
        ]
    },
    {
        id: 2,
        name: "Vivo X200 Ultra",
        brand: "Vivo",
        category: "Mobile",
        price: 115000,
        oldPrice: 129200,
        rating: 4.2,
        colors: ["Black", "Silver", "Gold"],
        image: "img/M2.webp",
        description: "A flagship camera phone with a large display, fast charging and premium build quality.",
        specs: [
            ["Brand", "Vivo"],
            ["Operating System", "Android"],
            ["Display", "6.78 inches AMOLED"],
            ["Camera", "200MP Ultra"],
            ["Battery", "5500 mAh"]
        ]
    },
    {
        id: 3,
        name: "Samsung Galaxy S25 Ultra",
        brand: "Samsung",
        category: "Mobile",
        price: 125000,
        oldPrice: 156250,
        rating: 4.6,
        colors: ["Black", "White", "Titanium"],
        image: "img/M3.webp",
        description: "Samsung's premium flagship with an edge-to-edge AMOLED display, S-Pen and pro-grade cameras.",
        specs: [
            ["Brand", "Samsung"],
            ["Operating System", "Android"],
            ["Display", "6.9 inches Dynamic AMOLED"],
            ["Camera", "200MP Quad"],
            ["S-Pen", "Included"]
        ]
    },
    {
        id: 4,
        name: "Redmagic 11 Pro",
        brand: "Redmagic",
        category: "Mobile",
        price: 90000,
        oldPrice: 102250,
        rating: 4.4,
        colors: ["Black", "Red"],
        image: "img/M4.webp",
        description: "A gaming powerhouse with a high refresh rate display, active cooling fan and shoulder triggers.",
        specs: [
            ["Brand", "Redmagic"],
            ["Operating System", "Android"],
            ["Display", "6.8 inches AMOLED 120Hz"],
            ["Cooling", "Active Fan"],
            ["Battery", "6000 mAh"]
        ]
    },
    {
        id: 5,
        name: "Huawei Z1",
        brand: "Huawei",
        category: "Mobile",
        price: 90000,
        oldPrice: 98900,
        rating: 4.0,
        colors: ["Black", "Silver"],
        image: "img/M5.webp",
        description: "Elegant design with a versatile camera setup and all-day battery life.",
        specs: [
            ["Brand", "Huawei"],
            ["Operating System", "Android"],
            ["Display", "6.7 inches OLED"],
            ["Camera", "50MP Triple"],
            ["Battery", "5000 mAh"]
        ]
    },

    // ---------------- Laptops ----------------
    {
        id: 6,
        name: "MacBook Pro",
        brand: "Apple",
        category: "Laptop",
        price: 150000,
        oldPrice: 176450,
        rating: 4.7,
        colors: ["Silver", "Gray"],
        image: "img/L1.webp",
        variants: ["M3", "M3 Pro"],
        description: "Pro performance in a sleek aluminium body with a brilliant Liquid Retina display.",
        specs: [
            ["Brand", "Apple"],
            ["Processor", "Apple M3 chip"],
            ["Display", "14 inch Liquid Retina"],
            ["Storage", "512GB SSD"],
            ["RAM", "16GB"]
        ]
    },
    {
        id: 7,
        name: "MacBook Air",
        brand: "Apple",
        category: "Laptop",
        price: 115000,
        oldPrice: 127800,
        rating: 4.5,
        colors: ["Silver", "Gold", "Gray"],
        image: "img/L2.webp",
        variants: ["M2", "M3"],
        description: "Ultra-thin, lightweight and silent with incredible battery life — perfect for everyday work.",
        specs: [
            ["Brand", "Apple"],
            ["Processor", "Apple M2 chip"],
            ["Display", "13.6 inch Liquid Retina"],
            ["Storage", "256GB SSD"],
            ["Weight", "1.24 kg"]
        ]
    },
    {
        id: 8,
        name: "MacBook Mini",
        brand: "Apple",
        category: "Laptop",
        price: 125000,
        oldPrice: 152450,
        rating: 4.3,
        colors: ["Silver", "Gray"],
        image: "img/L3.webp",
        variants: ["M2", "M2 Pro"],
        description: "Compact desktop power that fits anywhere — quiet, cool and incredibly fast.",
        specs: [
            ["Brand", "Apple"],
            ["Processor", "Apple M2 chip"],
            ["Ports", "HDMI, Thunderbolt 4"],
            ["Storage", "512GB SSD"],
            ["RAM", "16GB"]
        ]
    },
    {
        id: 9,
        name: "MacBook 2",
        brand: "Apple",
        category: "Laptop",
        price: 90000,
        oldPrice: 103450,
        rating: 4.1,
        colors: ["Silver", "Gray"],
        image: "img/L4.webp",
        description: "A reliable everyday laptop with great performance and the macOS experience.",
        specs: [
            ["Brand", "Apple"],
            ["Processor", "Apple M1 chip"],
            ["Display", "13.3 inch Retina"],
            ["Storage", "256GB SSD"],
            ["RAM", "8GB"]
        ]
    },
    {
        id: 10,
        name: "MacBook 3",
        brand: "Apple",
        category: "Laptop",
        price: 90000,
        oldPrice: 97850,
        rating: 3.9,
        colors: ["Silver", "Gray"],
        image: "img/L5.webp",
        description: "Great value MacBook for students and everyday computing.",
        specs: [
            ["Brand", "Apple"],
            ["Processor", "Apple M1 chip"],
            ["Display", "13.3 inch Retina"],
            ["Storage", "256GB SSD"],
            ["RAM", "8GB"]
        ]
    },

    // ---------------- Watches ----------------
    {
        id: 11,
        name: "SmartWatch 1",
        brand: "Noise",
        category: "Watch",
        price: 150000,
        oldPrice: 200000,
        rating: 4.2,
        colors: ["Black", "Silver"],
        image: "img/W1.webp",
        description: "A stylish smartwatch with health tracking, notifications and long battery life.",
        specs: [
            ["Brand", "Noise"],
            ["Display", "1.43 inch AMOLED"],
            ["Battery", "7 days"],
            ["Water Resistant", "IP68"],
            ["Connectivity", "Bluetooth 5.0"]
        ]
    },
    {
        id: 12,
        name: "Ultra Watch7",
        brand: "Samsung",
        category: "Watch",
        price: 115000,
        oldPrice: 133700,
        rating: 4.4,
        colors: ["Black", "Gold"],
        image: "img/W2.webp",
        description: "Rugged and premium smartwatch with advanced fitness tracking and GPS.",
        specs: [
            ["Brand", "Samsung"],
            ["Display", "1.47 inch AMOLED"],
            ["Battery", "5 days"],
            ["GPS", "Built-in"],
            ["Water Resistant", "5 ATM"]
        ]
    },
    {
        id: 13,
        name: "Titan Pro",
        brand: "Titan",
        category: "Watch",
        price: 125000,
        oldPrice: 160250,
        rating: 4.6,
        colors: ["Silver", "Gold"],
        image: "img/W3.webp",
        description: "A premium chronograph timepiece with a classic, elegant look.",
        specs: [
            ["Brand", "Titan"],
            ["Movement", "Quartz"],
            ["Dial", "Chronograph"],
            ["Strap", "Stainless Steel"],
            ["Water Resistant", "5 ATM"]
        ]
    },
    {
        id: 14,
        name: "Lige 7 Pro",
        brand: "Lige",
        category: "Watch",
        price: 90000,
        oldPrice: 107150,
        rating: 4.0,
        colors: ["Black", "Gold"],
        image: "img/W4.webp",
        description: "Modern smartwatch with a bright display and step, heart rate and sleep tracking.",
        specs: [
            ["Brand", "Lige"],
            ["Display", "1.39 inch"],
            ["Battery", "6 days"],
            ["Health", "Heart Rate + SpO2"],
            ["Connectivity", "Bluetooth 5.0"]
        ]
    },
    {
        id: 15,
        name: "G-Shock Pro",
        brand: "Casio",
        category: "Watch",
        price: 90000,
        oldPrice: 101100,
        rating: 4.5,
        colors: ["Black", "Gray"],
        image: "img/W5.webp",
        description: "Shock-resistant and durable with world time, stopwatch and backlight.",
        specs: [
            ["Brand", "Casio"],
            ["Movement", "Quartz"],
            ["Shock Resistant", "Yes"],
            ["Water Resistant", "20 BAR"],
            ["Power", "Solar"]
        ]
    },

    // ---------------- Headphones ----------------
    {
        id: 16,
        name: "Boat Buds2",
        brand: "boAt",
        category: "Headphone",
        price: 150000,
        oldPrice: 214300,
        rating: 4.1,
        colors: ["Black", "White"],
        image: "img/B1.webp",
        description: "Wireless earbuds with punchy bass, ENx noise cancellation and a pocketable case.",
        specs: [
            ["Brand", "boAt"],
            ["Type", "True Wireless"],
            ["Battery", "40H with case"],
            ["Noise Cancellation", "ENx"],
            ["Bluetooth", "v5.3"]
        ]
    },
    {
        id: 17,
        name: "Zebronics Boom",
        brand: "Zebronics",
        category: "Headphone",
        price: 115000,
        oldPrice: 143750,
        rating: 3.8,
        colors: ["Black"],
        image: "img/B2.webp",
        description: "Over-ear wireless headphone with deep bass and long playtime.",
        specs: [
            ["Brand", "Zebronics"],
            ["Type", "Over-Ear"],
            ["Battery", "30H"],
            ["Bluetooth", "v5.0"],
            ["Mic", "Built-in"]
        ]
    },
    {
        id: 18,
        name: "Realme Buds Pro",
        brand: "Realme",
        category: "Headphone",
        price: 125000,
        oldPrice: 173600,
        rating: 4.3,
        colors: ["Black", "White"],
        image: "img/B3.webp",
        description: "Active noise cancelling earbuds with immersive sound and low-latency gaming mode.",
        specs: [
            ["Brand", "Realme"],
            ["Type", "True Wireless"],
            ["ANC", "Active Noise Cancellation"],
            ["Battery", "38H with case"],
            ["Bluetooth", "v5.2"]
        ]
    },
    {
        id: 19,
        name: "Sony WH-1000XM4",
        brand: "Sony",
        category: "Headphone",
        price: 90000,
        oldPrice: 118400,
        rating: 4.7,
        colors: ["Black", "Silver"],
        image: "img/B4.webp",
        description: "Industry-leading noise cancellation with exceptional sound quality and comfort.",
        specs: [
            ["Brand", "Sony"],
            ["Type", "Over-Ear"],
            ["Noise Cancellation", "Industry-leading"],
            ["Battery", "30H"],
            ["Bluetooth", "v5.0"]
        ]
    },
    {
        id: 20,
        name: "Apple Buds Pro",
        brand: "Apple",
        category: "Headphone",
        price: 90000,
        oldPrice: 108450,
        rating: 4.5,
        colors: ["White"],
        image: "img/B5.webp",
        description: "Active noise cancelling wireless earbuds with Adaptive EQ and spatial audio.",
        specs: [
            ["Brand", "Apple"],
            ["Type", "True Wireless"],
            ["ANC", "Active Noise Cancellation"],
            ["Spatial Audio", "Yes"],
            ["Battery", "30H with case"]
        ]
    },

    // ---------------- Gadgets ----------------
    {
        id: 21,
        name: "PS5",
        brand: "Sony",
        category: "Gadget",
        price: 150000,
        oldPrice: 192300,
        rating: 4.8,
        colors: ["White", "Black"],
        image: "img/P1.webp",
        description: "Next-gen gaming console with lightning-fast SSD, ray tracing and DualSense controller.",
        specs: [
            ["Brand", "Sony"],
            ["Type", "Gaming Console"],
            ["Storage", "825GB SSD"],
            ["Graphics", "4K / 8K ready"],
            ["Controller", "DualSense"]
        ]
    },
    {
        id: 22,
        name: "X-Box Pro",
        brand: "Microsoft",
        category: "Gadget",
        price: 115000,
        oldPrice: 133700,
        rating: 4.4,
        colors: ["Black"],
        image: "img/P2.webp",
        description: "Powerful gaming console with Game Pass, quick resume and 4K gaming.",
        specs: [
            ["Brand", "Microsoft"],
            ["Type", "Gaming Console"],
            ["Storage", "1TB SSD"],
            ["Graphics", "4K gaming"],
            ["Controller", "Wireless"]
        ]
    },
    {
        id: 23,
        name: "Sony Monitor 4K",
        brand: "Sony",
        category: "Gadget",
        price: 125000,
        oldPrice: 154300,
        rating: 4.6,
        colors: ["Black"],
        image: "img/P3.webp",
        description: "4K UHD monitor with vibrant colors, great for creators and gamers.",
        specs: [
            ["Brand", "Sony"],
            ["Resolution", "4K UHD"],
            ["Size", "28 inch"],
            ["Panel", "IPS"],
            ["Ports", "HDMI x2, DP"]
        ]
    },
    {
        id: 24,
        name: "Gaming CPU",
        brand: "Intel",
        category: "Gadget",
        price: 90000,
        oldPrice: 102250,
        rating: 4.2,
        colors: ["Black"],
        image: "img/P4.webp",
        description: "High-performance gaming desktop ready for the latest titles at high settings.",
        specs: [
            ["Brand", "Intel"],
            ["Processor", "Intel Core i7"],
            ["Graphics", "RTX Series"],
            ["RAM", "16GB DDR5"],
            ["Storage", "1TB NVMe"]
        ]
    },
    {
        id: 25,
        name: "Portronics Gaming Keyboard",
        brand: "Portronics",
        category: "Gadget",
        price: 90000,
        oldPrice: 105900,
        rating: 4.0,
        colors: ["Black", "White"],
        image: "img/P5.webp",
        description: "Mechanical RGB gaming keyboard with fast switches and anti-ghosting keys.",
        specs: [
            ["Brand", "Portronics"],
            ["Type", "Mechanical"],
            ["Backlight", "RGB"],
            ["Keys", "Anti-ghosting"],
            ["Interface", "USB"]
        ]
    },

    // ---------------- Mobiles (more) ----------------
    {
        id: 26,
        name: "Google Pixel 9 Pro",
        brand: "Google",
        category: "Mobile",
        price: 79999,
        oldPrice: 89999,
        rating: 4.6,
        colors: ["Obsidian", "Porcelain"],
        variants: ["128GB", "256GB"],
        image: "img/M1.webp",
        gallery: ["img/M1.webp"],
        description: "Tensor-powered Pixel with best-in-class camera AI and seven years of updates.",
        specs: [
            ["Brand", "Google"],
            ["Operating System", "Android 14"],
            ["Display", "6.3 inches Super Actua"],
            ["Camera", "50MP Triple"],
            ["Battery", "4700 mAh"]
        ]
    },
    {
        id: 27,
        name: "OnePlus 12",
        brand: "OnePlus",
        category: "Mobile",
        price: 64999,
        oldPrice: 69999,
        rating: 4.4,
        colors: ["Flowy Emerald", "Silky Black"],
        variants: ["12GB/256GB", "16GB/512GB"],
        image: "img/M2.webp",
        gallery: ["img/M2.webp"],
        description: "Flagship speed with a 2K LTPO display, Hasselblad camera and 100W charging.",
        specs: [
            ["Brand", "OnePlus"],
            ["Operating System", "Android 14"],
            ["Display", "6.82 inches LTPO AMOLED"],
            ["Camera", "50MP Triple Hasselblad"],
            ["Battery", "5400 mAh"]
        ]
    },
    {
        id: 28,
        name: "Realme GT 6",
        brand: "Realme",
        category: "Mobile",
        price: 35999,
        oldPrice: 39999,
        rating: 4.2,
        colors: ["Fluid Silver", "Ray Black"],
        variants: ["8GB/128GB", "12GB/256GB"],
        image: "img/M3.webp",
        gallery: ["img/M3.webp"],
        description: "Powerful mid-range with a 120Hz OLED display and a 5500mAh battery.",
        specs: [
            ["Brand", "Realme"],
            ["Operating System", "Android 14"],
            ["Display", "6.78 inches OLED 120Hz"],
            ["Camera", "50MP Dual"],
            ["Battery", "5500 mAh"]
        ]
    },

    // ---------------- Laptops (more) ----------------
    {
        id: 29,
        name: "Dell XPS 15",
        brand: "Dell",
        category: "Laptop",
        price: 128000,
        oldPrice: 142000,
        rating: 4.5,
        colors: ["Platinum Silver"],
        variants: ["FHD+", "OLED"],
        image: "img/L1.webp",
        gallery: ["img/L1.webp"],
        description: "Premium 15-inch laptop with a stunning OLED option and serious performance.",
        specs: [
            ["Brand", "Dell"],
            ["Processor", "Intel Core Ultra 7"],
            ["Display", "15.6 inch 3.5K OLED"],
            ["Storage", "1TB SSD"],
            ["RAM", "32GB"]
        ]
    },
    {
        id: 30,
        name: "ASUS ROG Zephyrus",
        brand: "ASUS",
        category: "Laptop",
        price: 145000,
        oldPrice: 165000,
        rating: 4.6,
        colors: ["Grey", "Black"],
        variants: ["RTX 4060", "RTX 4070"],
        image: "img/L2.webp",
        gallery: ["img/L2.webp"],
        description: "Ultraportable gaming laptop with a high-refresh display and liquid-cooled GPU.",
        specs: [
            ["Brand", "ASUS"],
            ["Processor", "AMD Ryzen 9"],
            ["Display", "16 inch 240Hz OLED"],
            ["Graphics", "RTX 4060"],
            ["RAM", "16GB DDR5"]
        ]
    },
    {
        id: 31,
        name: "HP Pavilion 16",
        brand: "HP",
        category: "Laptop",
        price: 62000,
        oldPrice: 68000,
        rating: 4.1,
        colors: ["Silver", "Gold"],
        variants: ["i5/16GB", "i7/16GB"],
        image: "img/L3.webp",
        gallery: ["img/L3.webp"],
        description: "Versatile everyday laptop with a bright display and fast solid-state storage.",
        specs: [
            ["Brand", "HP"],
            ["Processor", "Intel Core i5"],
            ["Display", "16 inch FHD IPS"],
            ["Storage", "512GB SSD"],
            ["RAM", "16GB"]
        ]
    },

    // ---------------- Watches (more) ----------------
    {
        id: 32,
        name: "Apple Watch Series 10",
        brand: "Apple",
        category: "Watch",
        price: 41900,
        oldPrice: 46500,
        rating: 4.7,
        colors: ["Jet Black", "Silver"],
        variants: ["42mm", "46mm"],
        image: "img/W1.webp",
        gallery: ["img/W1.webp"],
        description: "The thinnest Apple Watch yet with a larger display and advanced health sensors.",
        specs: [
            ["Brand", "Apple"],
            ["Display", "LTPO OLED Retina"],
            ["Battery", "Up to 18 hours"],
            ["Water Resistance", "50m"],
            ["Connectivity", "Bluetooth, GPS"]
        ]
    },
    {
        id: 33,
        name: "Samsung Galaxy Watch 6",
        brand: "Samsung",
        category: "Watch",
        price: 28999,
        oldPrice: 32999,
        rating: 4.4,
        colors: ["Graphite", "Gold"],
        variants: ["40mm", "44mm"],
        image: "img/W2.webp",
        gallery: ["img/W2.webp"],
        description: "Snappy smartwatch with a vivid AMOLED screen and comprehensive wellness tracking.",
        specs: [
            ["Brand", "Samsung"],
            ["Display", "1.4 inch AMOLED"],
            ["Battery", "425 mAh"],
            ["Water Resistance", "5ATM"],
            ["Connectivity", "Bluetooth, GPS"]
        ]
    },
    {
        id: 34,
        name: "NoiseFit Pulse",
        brand: "Noise",
        category: "Watch",
        price: 2499,
        oldPrice: 3299,
        rating: 3.9,
        colors: ["Black", "Rose Pink", "Teal"],
        image: "img/W3.webp",
        gallery: ["img/W3.webp"],
        description: "Budget fitness band with heart-rate monitoring, SpO2 and a long battery life.",
        specs: [
            ["Brand", "Noise"],
            ["Display", "1.4 inch TFT"],
            ["Battery", "7 days"],
            ["Water Resistance", "IP68"],
            ["Sensors", "Heart rate, SpO2"]
        ]
    },

    // ---------------- Headphones (more) ----------------
    {
        id: 35,
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Headphone",
        price: 29990,
        oldPrice: 33990,
        rating: 4.8,
        colors: ["Black", "Silver"],
        image: "img/B1.webp",
        gallery: ["img/B1.webp"],
        description: "Industry-leading noise cancellation with exceptional sound quality and call clarity.",
        specs: [
            ["Brand", "Sony"],
            ["Type", "Over-ear Wireless"],
            ["Battery", "Up to 30 hours"],
            ["Noise Cancellation", "Yes"],
            ["Bluetooth", "5.2"]
        ]
    },
    {
        id: 36,
        name: "JBL Tune 770NC",
        brand: "JBL",
        category: "Headphone",
        price: 7999,
        oldPrice: 8999,
        rating: 4.2,
        colors: ["Black", "Blue"],
        image: "img/B2.webp",
        gallery: ["img/B2.webp"],
        description: "Affordable wireless over-ears with active noise cancelling and JBL Pure Bass.",
        specs: [
            ["Brand", "JBL"],
            ["Type", "Over-ear Wireless"],
            ["Battery", "Up to 70 hours"],
            ["Noise Cancellation", "Yes"],
            ["Bluetooth", "5.3"]
        ]
    },
    {
        id: 37,
        name: "boAt Airdopes 141",
        brand: "boAt",
        category: "Headphone",
        price: 1299,
        oldPrice: 1799,
        rating: 3.8,
        colors: ["Black", "White"],
        image: "img/B3.webp",
        gallery: ["img/B3.webp"],
        description: "Compact true wireless earbuds with punchy sound, low latency and pocket pricing.",
        specs: [
            ["Brand", "boAt"],
            ["Type", "TWS Earbuds"],
            ["Battery", "Up to 42 hours"],
            ["Water Resistance", "IPX4"],
            ["Bluetooth", "5.1"]
        ]
    },

    // ---------------- Gadgets (more) ----------------
    {
        id: 38,
        name: "Nintendo Switch OLED",
        brand: "Nintendo",
        category: "Gadget",
        price: 25999,
        oldPrice: 29999,
        rating: 4.6,
        colors: ["White", "Neon Red/Blue"],
        image: "img/P1.webp",
        gallery: ["img/P1.webp"],
        description: "Versatile hybrid console with a vibrant OLED screen and a massive game library.",
        specs: [
            ["Brand", "Nintendo"],
            ["Display", "7 inch OLED"],
            ["Storage", "64GB"],
            ["Battery", "4.5 to 9 hours"],
            ["Multiplayer", "Local & Online"]
        ]
    },
    {
        id: 39,
        name: "DJI Mini 4 Pro",
        brand: "DJI",
        category: "Gadget",
        price: 105000,
        oldPrice: 118000,
        rating: 4.7,
        colors: ["Grey"],
        image: "img/P2.webp",
        gallery: ["img/P2.webp"],
        description: "Ultra-light camera drone with 4K HDR video, obstacle sensing and 34-minute flights.",
        specs: [
            ["Brand", "DJI"],
            ["Camera", "4K HDR 60fps"],
            ["Weight", "Under 249g"],
            ["Flight Time", "Up to 34 min"],
            ["Obstacle Sensing", "Omnidirectional"]
        ]
    },
    {
        id: 40,
        name: "Anker PowerCore 20000",
        brand: "Anker",
        category: "Gadget",
        price: 4999,
        oldPrice: 6499,
        rating: 4.3,
        colors: ["Black"],
        image: "img/P3.webp",
        gallery: ["img/P3.webp"],
        description: "High-capacity power bank with fast charging for phones, tablets and more.",
        specs: [
            ["Brand", "Anker"],
            ["Capacity", "20000 mAh"],
            ["Output", "22.5W Fast Charge"],
            ["Ports", "USB-A x2, USB-C"],
            ["Charging", "Up to 5 phones"]
        ]
    },
    {
        id: 41,
        name: "OnePlus 13R",
        brand: "OnePlus",
        category: "Mobile",
        price: 42999,
        oldPrice: 47999,
        rating: 4.4,
        colors: ["Nebula Noir", "Astral Trail"],
        variants: ["12GB/256GB", "16GB/512GB"],
        image: "img/M4.webp",
        gallery: ["img/M4.webp"],
        description: "Flagship-grade OnePlus phone with a silky 120Hz display, big battery and fast charging.",
        specs: [
            ["Brand", "OnePlus"],
            ["Operating System", "Android 15"],
            ["Display", "6.78 inches 120Hz AMOLED"],
            ["Camera", "50MP Triple"],
            ["Battery", "6000 mAh"]
        ]
    },
    {
        id: 42,
        name: "LG Gram Pro",
        brand: "LG",
        category: "Laptop",
        price: 129999,
        oldPrice: 149999,
        rating: 4.5,
        colors: ["Obsidian Black", "Titan Silver"],
        variants: ["16GB/1TB", "32GB/2TB"],
        image: "img/L4.webp",
        gallery: ["img/L4.webp"],
        description: "Ultra-light 16-inch laptop with all-day battery and a gorgeous OLED display.",
        specs: [
            ["Brand", "LG"],
            ["Operating System", "Windows 11"],
            ["Display", "16 inches OLED 2.8K"],
            ["Processor", "Intel Core Ultra 7"],
            ["Weight", "1.2 kg"]
        ]
    },
    {
        id: 43,
        name: "Garmin Fenix 8",
        brand: "Garmin",
        category: "Watch",
        price: 94990,
        oldPrice: 104990,
        rating: 4.7,
        colors: ["Graphite", "Amber"],
        variants: ["43mm", "47mm"],
        image: "img/W4.webp",
        gallery: ["img/W4.webp"],
        description: "Premium multisport GPS watch with a rugged build, AMOLED display and advanced health tracking.",
        specs: [
            ["Brand", "Garmin"],
            ["Display", "1.4 inches AMOLED"],
            ["Battery", "Up to 29 days"],
            ["Water Rating", "10 ATM"],
            ["GPS", "Multi-band"]
        ]
    },
    {
        id: 44,
        name: "JBL Live 770NC",
        brand: "JBL",
        category: "Headphone",
        price: 14999,
        oldPrice: 19999,
        rating: 4.4,
        colors: ["Black", "White", "Blue"],
        image: "img/B4.webp",
        gallery: ["img/B4.webp"],
        description: "Adaptive noise-cancelling over-ears with JBL signature sound and a long 65-hour battery.",
        specs: [
            ["Brand", "JBL"],
            ["Type", "Over-ear"],
            ["Noise Cancelling", "Adaptive ANC"],
            ["Battery", "Up to 65 hours"],
            ["Bluetooth", "5.3"]
        ]
    },
    {
        id: 45,
        name: "GoPro Hero 13",
        brand: "GoPro",
        category: "Gadget",
        price: 48999,
        oldPrice: 54999,
        rating: 4.6,
        colors: ["Black"],
        image: "img/P4.webp",
        gallery: ["img/P4.webp"],
        description: "Rugged 5.3K action camera with stabilisation, waterproofing and a modular lens system.",
        specs: [
            ["Brand", "GoPro"],
            ["Video", "5.3K 30fps"],
            ["Waterproof", "10 m"],
            ["Stabilisation", "HyperSmooth 6.0"],
            ["Battery", "1900 mAh"]
        ]
    }
];
