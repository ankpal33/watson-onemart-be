const dotenv = require("dotenv");
const connectDB = require("../config/db");

const Category = require("../models/Category");
const Subcategory = require("../models/Subcategory");
const Product = require("../models/Product");
const Item = require("../models/Item");

dotenv.config();

const seedHierarchy = async () => {
    try {
        await connectDB();

        // Clean up all collections
        await Item.deleteMany();
        await Product.deleteMany();
        await Subcategory.deleteMany();
        await Category.deleteMany();

        console.log("🗑️  Cleared all collections");

        // ─── 1. CATEGORIES ─────────────────────────────────────────────────────
        const categories = await Category.insertMany([
            { name: "Pantry Essentials", icon: "pantry.svg", color: "#E65100", bgColor: "#FFE0B2", description: "Fruits, vegetables, bakery & poultry" },
            { name: "Fresh & Perishables", icon: "fresh.svg", color: "#007004", bgColor: "#E8F5E9", description: "Grocery, staples, dry fruits & nuts" },
            { name: "Snacks & Ready-to-Eat", icon: "snacks.svg", color: "#850000", bgColor: "#FFDEDE", description: "Packaged food, chips & instant meals" },
            { name: "Beverages & Drinks", icon: "beverages.svg", color: "#824B00", bgColor: "#FFEED6", description: "Juices, sodas, tea & coffee" },
            { name: "Personal Care", icon: "wellness.svg", color: "#F13983", bgColor: "#FCE4EC", description: "Hygiene, baby care & cosmetics" },
            { name: "Home & Kitchen", icon: "home.svg", color: "#00999E", bgColor: "#D6FEFF", description: "Appliances, plastics & dining ware" },
        ]);

        const [pantry, fresh, snacks, beverages, personalCare, homeKitchen] = categories;

        console.log("✅ Categories seeded");

        // ─── 2. SUBCATEGORIES ──────────────────────────────────────────────────
        const subcategories = await Subcategory.insertMany([
            // Pantry Essentials
            { name: "Grains & Flours", icon: "grain", category: pantry._id },
            { name: "Oils & Condiments", icon: "oil_barrel", category: pantry._id },
            { name: "Dry Fruits & Nuts", icon: "eco", category: pantry._id },
            { name: "Spices & Masalas", icon: "restaurant", category: pantry._id },
            // Fresh & Perishables
            { name: "Fruits", icon: "apple", category: fresh._id },
            { name: "Vegetables", icon: "grass", category: fresh._id },
            { name: "Bakery", icon: "bakery_dining", category: fresh._id },
            { name: "Poultry", icon: "set_meal", category: fresh._id },
            // Snacks & Ready-to-Eat
            { name: "Chips & Crisps", icon: "local_dining", category: snacks._id },
            { name: "Noodles & Pasta", icon: "ramen_dining", category: snacks._id },
            { name: "Cookies & Biscuits", icon: "cookie", category: snacks._id },
            // Beverages & Drinks
            { name: "Hot Beverages", icon: "coffee", category: beverages._id },
            { name: "Juices", icon: "local_drink", category: beverages._id },
            { name: "Soft Drinks", icon: "sports_bar", category: beverages._id },
            // Personal Care
            { name: "Hair Care", icon: "shower", category: personalCare._id },
            { name: "Skin Care", icon: "face", category: personalCare._id },
            { name: "Baby Care", icon: "child_care", category: personalCare._id },
            // Home & Kitchen
            { name: "Kitchenware", icon: "kitchen", category: homeKitchen._id },
            { name: "Cleaning", icon: "cleaning_services", category: homeKitchen._id },
        ]);

        const [
            grainsFlours, oilsCondiments, dryFruitsNuts, spicesMasalas,
            fruits, vegetables, bakery, poultry,
            chipsCrisps, noodlesPasta, cookiesBiscuits,
            hotBeverages, juices, softDrinks,
            hairCare, skinCare, babyCare,
            kitchenware, cleaning
        ] = subcategories;

        console.log("✅ Subcategories seeded");

        // ─── 3. PRODUCTS ───────────────────────────────────────────────────────
        const products = await Product.insertMany([
            // Grains & Flours
            { name: "Flour", icon: "flour", subcategory: grainsFlours._id },
            { name: "Rice", icon: "rice_bowl", subcategory: grainsFlours._id },
            { name: "Pulses", icon: "nutrition", subcategory: grainsFlours._id },
            // Oils & Condiments
            { name: "Oil", icon: "oil_barrel", subcategory: oilsCondiments._id },
            { name: "Ghee", icon: "opacity", subcategory: oilsCondiments._id },
            // Dry Fruits & Nuts
            { name: "Almonds", icon: "eco", subcategory: dryFruitsNuts._id },
            { name: "Cashews", icon: "eco", subcategory: dryFruitsNuts._id },
            // Spices & Masalas
            { name: "Turmeric", icon: "restaurant", subcategory: spicesMasalas._id },
            { name: "Red Chilli", icon: "restaurant", subcategory: spicesMasalas._id },
            // Fruits
            { name: "Apples", icon: "apple", subcategory: fruits._id },
            { name: "Bananas", icon: "apple", subcategory: fruits._id },
            // Vegetables
            { name: "Tomatoes", icon: "grass", subcategory: vegetables._id },
            { name: "Onions", icon: "grass", subcategory: vegetables._id },
            // Bakery
            { name: "Bread", icon: "bakery_dining", subcategory: bakery._id },
            { name: "Buns", icon: "bakery_dining", subcategory: bakery._id },
            // Poultry
            { name: "Eggs", icon: "set_meal", subcategory: poultry._id },
            { name: "Chicken", icon: "set_meal", subcategory: poultry._id },
            // Chips & Crisps
            { name: "Chips", icon: "local_dining", subcategory: chipsCrisps._id },
            // Noodles & Pasta
            { name: "Noodles", icon: "ramen_dining", subcategory: noodlesPasta._id },
            // Cookies & Biscuits
            { name: "Cookies", icon: "cookie", subcategory: cookiesBiscuits._id },
            { name: "Biscuits", icon: "cookie", subcategory: cookiesBiscuits._id },
            // Hot Beverages
            { name: "Tea", icon: "emoji_food_beverage", subcategory: hotBeverages._id },
            { name: "Coffee", icon: "coffee", subcategory: hotBeverages._id },
            // Juices
            { name: "Juices", icon: "local_drink", subcategory: juices._id },
            // Soft Drinks
            { name: "Soft Drinks", icon: "sports_bar", subcategory: softDrinks._id },
            // Hair Care
            { name: "Shampoo", icon: "shower", subcategory: hairCare._id },
            { name: "Conditioner", icon: "spa", subcategory: hairCare._id },
            // Skin Care
            { name: "Face Wash", icon: "face", subcategory: skinCare._id },
            { name: "Body Lotion", icon: "health_and_beauty", subcategory: skinCare._id },
            { name: "Body Wash", icon: "soap", subcategory: skinCare._id },
            // Baby Care
            { name: "Baby Lotion", icon: "child_care", subcategory: babyCare._id },
            // Kitchenware
            { name: "Cookware", icon: "kitchen", subcategory: kitchenware._id },
            { name: "Dinnerware", icon: "dining", subcategory: kitchenware._id },
            // Cleaning
            { name: "Floor Cleaner", icon: "cleaning_services", subcategory: cleaning._id },
            { name: "Dishwash", icon: "cleaning_services", subcategory: cleaning._id },
        ]);

        // Create a lookup map: product name -> product doc
        const prodMap = {};
        for (const p of products) prodMap[p.name] = p;

        console.log("✅ Products seeded");

        // ─── 4. ITEMS (multiple size/brand variants per product) ───────────────
        await Item.insertMany([

            // ── Flour ──────────────────────────────────────────────────────────
            { name: "Aashirvaad Atta", size: "1kg", sku: "PAN-FLR-001", stock: 200, threshold: 30, product: prodMap["Flour"]._id },
            { name: "Aashirvaad Atta", size: "5kg", sku: "PAN-FLR-002", stock: 10, threshold: 20, product: prodMap["Flour"]._id },
            { name: "Aashirvaad Atta", size: "10kg", sku: "PAN-FLR-003", stock: 60, threshold: 10, product: prodMap["Flour"]._id },
            { name: "Pillsbury Atta", size: "1kg", sku: "PAN-FLR-004", stock: 180, threshold: 25, product: prodMap["Flour"]._id },
            { name: "Pillsbury Atta", size: "5kg", sku: "PAN-FLR-005", stock: 100, threshold: 15, product: prodMap["Flour"]._id },
            { name: "Pillsbury Atta", size: "10kg", sku: "PAN-FLR-006", stock: 5, threshold: 8, product: prodMap["Flour"]._id },
            { name: "Shakti Bhog Atta", size: "5kg", sku: "PAN-FLR-007", stock: 80, threshold: 12, product: prodMap["Flour"]._id },
            { name: "Shakti Bhog Atta", size: "10kg", sku: "PAN-FLR-008", stock: 40, threshold: 8, product: prodMap["Flour"]._id },

            // ── Rice ───────────────────────────────────────────────────────────
            { name: "India Gate Basmati", size: "1kg", sku: "PAN-RIC-001", stock: 180, threshold: 25, product: prodMap["Rice"]._id },
            { name: "India Gate Basmati", size: "5kg", sku: "PAN-RIC-002", stock: 150, threshold: 20, product: prodMap["Rice"]._id },
            { name: "India Gate Basmati", size: "10kg", sku: "PAN-RIC-003", stock: 60, threshold: 10, product: prodMap["Rice"]._id },
            { name: "Daawat Long Grain", size: "1kg", sku: "PAN-RIC-004", stock: 9, threshold: 15, product: prodMap["Rice"]._id },
            { name: "Daawat Long Grain", size: "5kg", sku: "PAN-RIC-005", stock: 70, threshold: 12, product: prodMap["Rice"]._id },
            { name: "Kohinoor Super Basmati", size: "1kg", sku: "PAN-RIC-006", stock: 110, threshold: 18, product: prodMap["Rice"]._id },
            { name: "Kohinoor Super Basmati", size: "5kg", sku: "PAN-RIC-007", stock: 5, threshold: 10, product: prodMap["Rice"]._id },

            // ── Pulses ─────────────────────────────────────────────────────────
            { name: "Toor Dal", size: "500g", sku: "PAN-PUL-001", stock: 120, threshold: 20, product: prodMap["Pulses"]._id },
            { name: "Toor Dal", size: "1kg", sku: "PAN-PUL-002", stock: 90, threshold: 15, product: prodMap["Pulses"]._id },
            { name: "Toor Dal", size: "5kg", sku: "PAN-PUL-003", stock: 40, threshold: 8, product: prodMap["Pulses"]._id },
            { name: "Moong Dal", size: "500g", sku: "PAN-PUL-004", stock: 1, threshold: 15, product: prodMap["Pulses"]._id },
            { name: "Moong Dal", size: "1kg", sku: "PAN-PUL-005", stock: 60, threshold: 10, product: prodMap["Pulses"]._id },
            { name: "Chana Dal", size: "500g", sku: "PAN-PUL-006", stock: 80, threshold: 12, product: prodMap["Pulses"]._id },
            { name: "Chana Dal", size: "1kg", sku: "PAN-PUL-007", stock: 50, threshold: 10, product: prodMap["Pulses"]._id },
            { name: "Masoor Dal", size: "500g", sku: "PAN-PUL-008", stock: 75, threshold: 12, product: prodMap["Pulses"]._id },

            // ── Oil ────────────────────────────────────────────────────────────
            { name: "Fortune Sunflower Oil", size: "500ml", sku: "PAN-OIL-001", stock: 120, threshold: 20, product: prodMap["Oil"]._id },
            { name: "Fortune Sunflower Oil", size: "1L", sku: "PAN-OIL-002", stock: 80, threshold: 15, product: prodMap["Oil"]._id },
            { name: "Fortune Sunflower Oil", size: "5L", sku: "PAN-OIL-003", stock: 40, threshold: 8, product: prodMap["Oil"]._id },
            { name: "Saffola Gold", size: "1L", sku: "PAN-OIL-004", stock: 70, threshold: 12, product: prodMap["Oil"]._id },
            { name: "Saffola Gold", size: "2L", sku: "PAN-OIL-005", stock: 50, threshold: 10, product: prodMap["Oil"]._id },
            { name: "Dhara Mustard Oil", size: "1L", sku: "PAN-OIL-006", stock: 9, threshold: 15, product: prodMap["Oil"]._id },
            { name: "Dhara Mustard Oil", size: "5L", sku: "PAN-OIL-007", stock: 35, threshold: 8, product: prodMap["Oil"]._id },

            // ── Ghee ───────────────────────────────────────────────────────────
            { name: "Amul Pure Ghee", size: "200ml", sku: "PAN-GHE-001", stock: 90, threshold: 15, product: prodMap["Ghee"]._id },
            { name: "Amul Pure Ghee", size: "500ml", sku: "PAN-GHE-002", stock: 60, threshold: 10, product: prodMap["Ghee"]._id },
            { name: "Amul Pure Ghee", size: "1kg", sku: "PAN-GHE-003", stock: 40, threshold: 8, product: prodMap["Ghee"]._id },
            { name: "Patanjali Ghee", size: "1kg", sku: "PAN-GHE-004", stock: 50, threshold: 8, product: prodMap["Ghee"]._id },
            { name: "Mother Dairy Ghee", size: "500ml", sku: "PAN-GHE-005", stock: 45, threshold: 8, product: prodMap["Ghee"]._id },

            // ── Almonds ────────────────────────────────────────────────────────
            { name: "California Almonds", size: "100g", sku: "PAN-ALM-001", stock: 80, threshold: 12, product: prodMap["Almonds"]._id },
            { name: "California Almonds", size: "250g", sku: "PAN-ALM-002", stock: 6, threshold: 10, product: prodMap["Almonds"]._id },
            { name: "California Almonds", size: "500g", sku: "PAN-ALM-003", stock: 40, threshold: 8, product: prodMap["Almonds"]._id },
            { name: "Royal Dry Almonds", size: "1kg", sku: "PAN-ALM-004", stock: 25, threshold: 5, product: prodMap["Almonds"]._id },

            // ── Cashews ────────────────────────────────────────────────────────
            { name: "W320 Cashews", size: "100g", sku: "PAN-CSH-001", stock: 70, threshold: 10, product: prodMap["Cashews"]._id },
            { name: "W320 Cashews", size: "250g", sku: "PAN-CSH-002", stock: 5, threshold: 8, product: prodMap["Cashews"]._id },
            { name: "W320 Cashews", size: "500g", sku: "PAN-CSH-003", stock: 35, threshold: 6, product: prodMap["Cashews"]._id },
            { name: "Premium Cashews", size: "1kg", sku: "PAN-CSH-004", stock: 20, threshold: 5, product: prodMap["Cashews"]._id },

            // ── Turmeric ───────────────────────────────────────────────────────
            { name: "Everest Turmeric", size: "100g", sku: "PAN-TUR-001", stock: 110, threshold: 20, product: prodMap["Turmeric"]._id },
            { name: "Everest Turmeric", size: "200g", sku: "PAN-TUR-002", stock: 70, threshold: 12, product: prodMap["Turmeric"]._id },
            { name: "MDH Turmeric", size: "100g", sku: "PAN-TUR-003", stock: 90, threshold: 15, product: prodMap["Turmeric"]._id },
            { name: "Catch Turmeric", size: "200g", sku: "PAN-TUR-004", stock: 65, threshold: 10, product: prodMap["Turmeric"]._id },

            // ── Red Chilli ─────────────────────────────────────────────────────
            { name: "MDH Red Chilli", size: "100g", sku: "PAN-CHI-001", stock: 95, threshold: 18, product: prodMap["Red Chilli"]._id },
            { name: "MDH Red Chilli", size: "500g", sku: "PAN-CHI-002", stock: 5, threshold: 10, product: prodMap["Red Chilli"]._id },
            { name: "Everest Red Chilli", size: "100g", sku: "PAN-CHI-003", stock: 80, threshold: 15, product: prodMap["Red Chilli"]._id },
            { name: "Catch Red Chilli", size: "200g", sku: "PAN-CHI-004", stock: 60, threshold: 10, product: prodMap["Red Chilli"]._id },

            // ── Apples ─────────────────────────────────────────────────────────
            { name: "Red Apples", size: "500g", sku: "FRS-APL-001", stock: 120, threshold: 20, product: prodMap["Apples"]._id },
            { name: "Red Apples", size: "1kg", sku: "FRS-APL-002", stock: 10, threshold: 18, product: prodMap["Apples"]._id },
            { name: "Green Apples", size: "500g", sku: "FRS-APL-003", stock: 80, threshold: 12, product: prodMap["Apples"]._id },
            { name: "Green Apples", size: "1kg", sku: "FRS-APL-004", stock: 6, threshold: 10, product: prodMap["Apples"]._id },

            // ── Bananas ────────────────────────────────────────────────────────
            { name: "Bananas", size: "6pcs", sku: "FRS-BAN-001", stock: 90, threshold: 15, product: prodMap["Bananas"]._id },
            { name: "Bananas", size: "1 dozen", sku: "FRS-BAN-002", stock: 70, threshold: 12, product: prodMap["Bananas"]._id },
            { name: "Robusta Bananas", size: "1kg", sku: "FRS-BAN-003", stock: 55, threshold: 10, product: prodMap["Bananas"]._id },

            // ── Vegetables ─────────────────────────────────────────────────────
            { name: "Tomatoes", size: "500g", sku: "FRS-TOM-001", stock: 160, threshold: 25, product: prodMap["Tomatoes"]._id },
            { name: "Tomatoes", size: "1kg", sku: "FRS-TOM-002", stock: 140, threshold: 22, product: prodMap["Tomatoes"]._id },
            { name: "Onions", size: "1kg", sku: "FRS-ONI-001", stock: 15, threshold: 22, product: prodMap["Onions"]._id },
            { name: "Onions", size: "2kg", sku: "FRS-ONI-002", stock: 90, threshold: 15, product: prodMap["Onions"]._id },
            { name: "Onions", size: "5kg", sku: "FRS-ONI-003", stock: 50, threshold: 8, product: prodMap["Onions"]._id },

            // ── Bakery ─────────────────────────────────────────────────────────
            { name: "Britannia Bread", size: "400g", sku: "FRS-BRD-001", stock: 55, threshold: 10, product: prodMap["Bread"]._id },
            { name: "Britannia Bread", size: "800g", sku: "FRS-BRD-002", stock: 40, threshold: 8, product: prodMap["Bread"]._id },
            { name: "Modern Bread", size: "400g", sku: "FRS-BRD-003", stock: 45, threshold: 8, product: prodMap["Bread"]._id },
            { name: "Burger Buns", size: "6pcs", sku: "FRS-BUN-001", stock: 35, threshold: 8, product: prodMap["Buns"]._id },
            { name: "Burger Buns", size: "12pcs", sku: "FRS-BUN-002", stock: 20, threshold: 5, product: prodMap["Buns"]._id },
            { name: "Dinner Rolls", size: "6pcs", sku: "FRS-BUN-003", stock: 30, threshold: 6, product: prodMap["Buns"]._id },

            // ── Poultry ────────────────────────────────────────────────────────
            { name: "Eggs", size: "6pcs", sku: "FRS-EGG-001", stock: 90, threshold: 15, product: prodMap["Eggs"]._id },
            { name: "Eggs", size: "12pcs", sku: "FRS-EGG-002", stock: 70, threshold: 12, product: prodMap["Eggs"]._id },
            { name: "Eggs", size: "30pcs", sku: "FRS-EGG-003", stock: 40, threshold: 8, product: prodMap["Eggs"]._id },
            { name: "Fresh Chicken", size: "500g", sku: "FRS-CHK-001", stock: 50, threshold: 10, product: prodMap["Chicken"]._id },
            { name: "Fresh Chicken", size: "1kg", sku: "FRS-CHK-002", stock: 35, threshold: 8, product: prodMap["Chicken"]._id },

            // ── Chips & Crisps ─────────────────────────────────────────────────
            { name: "Lays Classic", size: "26g", sku: "SNK-CHP-001", stock: 130, threshold: 25, product: prodMap["Chips"]._id },
            { name: "Lays Classic", size: "52g", sku: "SNK-CHP-002", stock: 100, threshold: 20, product: prodMap["Chips"]._id },
            { name: "Lays Classic", size: "108g", sku: "SNK-CHP-003", stock: 60, threshold: 12, product: prodMap["Chips"]._id },
            { name: "Kurkure Masala", size: "90g", sku: "SNK-CHP-004", stock: 90, threshold: 15, product: prodMap["Chips"]._id },
            { name: "Bingo Mad Angles", size: "75g", sku: "SNK-CHP-005", stock: 80, threshold: 15, product: prodMap["Chips"]._id },

            // ── Noodles & Pasta ────────────────────────────────────────────────
            { name: "Maggi Noodles", size: "70g", sku: "SNK-NDL-001", stock: 120, threshold: 20, product: prodMap["Noodles"]._id },
            { name: "Maggi Noodles", size: "4-pack", sku: "SNK-NDL-002", stock: 85, threshold: 15, product: prodMap["Noodles"]._id },
            { name: "Top Ramen Masala", size: "70g", sku: "SNK-NDL-003", stock: 90, threshold: 15, product: prodMap["Noodles"]._id },
            { name: "Yippee Magic Masala", size: "60g", sku: "SNK-NDL-004", stock: 100, threshold: 18, product: prodMap["Noodles"]._id },

            // ── Cookies & Biscuits ─────────────────────────────────────────────
            { name: "Oreo Cookies", size: "120g", sku: "SNK-CKI-001", stock: 80, threshold: 15, product: prodMap["Cookies"]._id },
            { name: "Oreo Cookies", size: "300g", sku: "SNK-CKI-002", stock: 55, threshold: 10, product: prodMap["Cookies"]._id },
            { name: "Goodday Butter Cookies", size: "75g", sku: "SNK-CKI-003", stock: 90, threshold: 15, product: prodMap["Cookies"]._id },
            { name: "Parle-G Biscuits", size: "100g", sku: "SNK-BIS-001", stock: 14, threshold: 25, product: prodMap["Biscuits"]._id },
            { name: "Parle-G Biscuits", size: "800g", sku: "SNK-BIS-002", stock: 80, threshold: 15, product: prodMap["Biscuits"]._id },
            { name: "Bourbon Biscuits", size: "150g", sku: "SNK-BIS-003", stock: 90, threshold: 15, product: prodMap["Biscuits"]._id },
            { name: "Krackjack Biscuits", size: "200g", sku: "SNK-BIS-004", stock: 70, threshold: 12, product: prodMap["Biscuits"]._id },

            // ── Tea ────────────────────────────────────────────────────────────
            { name: "Tata Tea Gold", size: "250g", sku: "BEV-TEA-001", stock: 10, threshold: 18, product: prodMap["Tea"]._id },
            { name: "Tata Tea Gold", size: "500g", sku: "BEV-TEA-002", stock: 75, threshold: 15, product: prodMap["Tea"]._id },
            { name: "Tata Tea Gold", size: "1kg", sku: "BEV-TEA-003", stock: 40, threshold: 8, product: prodMap["Tea"]._id },
            { name: "Red Label Tea", size: "250g", sku: "BEV-TEA-004", stock: 90, threshold: 15, product: prodMap["Tea"]._id },
            { name: "Red Label Tea", size: "500g", sku: "BEV-TEA-005", stock: 60, threshold: 10, product: prodMap["Tea"]._id },
            { name: "Wagh Bakri Tea", size: "250g", sku: "BEV-TEA-006", stock: 80, threshold: 12, product: prodMap["Tea"]._id },

            // ── Coffee ─────────────────────────────────────────────────────────
            { name: "Nescafe Classic", size: "50g", sku: "BEV-COF-001", stock: 90, threshold: 15, product: prodMap["Coffee"]._id },
            { name: "Nescafe Classic", size: "100g", sku: "BEV-COF-002", stock: 65, threshold: 12, product: prodMap["Coffee"]._id },
            { name: "Nescafe Classic", size: "200g", sku: "BEV-COF-003", stock: 40, threshold: 8, product: prodMap["Coffee"]._id },
            { name: "Bru Gold Coffee", size: "50g", sku: "BEV-COF-004", stock: 75, threshold: 12, product: prodMap["Coffee"]._id },
            { name: "Bru Gold Coffee", size: "100g", sku: "BEV-COF-005", stock: 55, threshold: 10, product: prodMap["Coffee"]._id },

            // ── Juices ─────────────────────────────────────────────────────────
            { name: "Real Mixed Fruit", size: "200ml", sku: "BEV-JUI-001", stock: 120, threshold: 20, product: prodMap["Juices"]._id },
            { name: "Real Mixed Fruit", size: "1L", sku: "BEV-JUI-002", stock: 80, threshold: 15, product: prodMap["Juices"]._id },
            { name: "Tropicana Orange", size: "1L", sku: "BEV-JUI-003", stock: 70, threshold: 12, product: prodMap["Juices"]._id },
            { name: "Tropicana Apple", size: "1L", sku: "BEV-JUI-004", stock: 65, threshold: 10, product: prodMap["Juices"]._id },
            { name: "Maaza Mango", size: "600ml", sku: "BEV-JUI-005", stock: 90, threshold: 15, product: prodMap["Juices"]._id },

            // ── Soft Drinks ────────────────────────────────────────────────────
            { name: "Coca-Cola", size: "250ml", sku: "BEV-SFT-001", stock: 150, threshold: 25, product: prodMap["Soft Drinks"]._id },
            { name: "Coca-Cola", size: "500ml", sku: "BEV-SFT-002", stock: 120, threshold: 20, product: prodMap["Soft Drinks"]._id },
            { name: "Coca-Cola", size: "2L", sku: "BEV-SFT-003", stock: 80, threshold: 15, product: prodMap["Soft Drinks"]._id },
            { name: "Pepsi", size: "250ml", sku: "BEV-SFT-004", stock: 130, threshold: 22, product: prodMap["Soft Drinks"]._id },
            { name: "Pepsi", size: "500ml", sku: "BEV-SFT-005", stock: 100, threshold: 18, product: prodMap["Soft Drinks"]._id },
            { name: "Sprite", size: "500ml", sku: "BEV-SFT-006", stock: 110, threshold: 18, product: prodMap["Soft Drinks"]._id },

            // ── Shampoo ────────────────────────────────────────────────────────
            { name: "Pantene Pro-V", size: "180ml", sku: "PER-SHA-001", stock: 80, threshold: 15, product: prodMap["Shampoo"]._id },
            { name: "Pantene Pro-V", size: "400ml", sku: "PER-SHA-002", stock: 55, threshold: 10, product: prodMap["Shampoo"]._id },
            { name: "Head & Shoulders", size: "180ml", sku: "PER-SHA-003", stock: 70, threshold: 12, product: prodMap["Shampoo"]._id },
            { name: "Head & Shoulders", size: "340ml", sku: "PER-SHA-004", stock: 50, threshold: 8, product: prodMap["Shampoo"]._id },
            { name: "Dove Shampoo", size: "180ml", sku: "PER-SHA-005", stock: 65, threshold: 10, product: prodMap["Shampoo"]._id },
            { name: "Dove Shampoo", size: "340ml", sku: "PER-SHA-006", stock: 45, threshold: 8, product: prodMap["Shampoo"]._id },

            // ── Conditioner ────────────────────────────────────────────────────
            { name: "Dove Conditioner", size: "80ml", sku: "PER-CON-001", stock: 70, threshold: 12, product: prodMap["Conditioner"]._id },
            { name: "Dove Conditioner", size: "180ml", sku: "PER-CON-002", stock: 50, threshold: 8, product: prodMap["Conditioner"]._id },
            { name: "Pantene Conditioner", size: "180ml", sku: "PER-CON-003", stock: 55, threshold: 10, product: prodMap["Conditioner"]._id },
            { name: "TRESemmé Conditioner", size: "190ml", sku: "PER-CON-004", stock: 40, threshold: 8, product: prodMap["Conditioner"]._id },

            // ── Face Wash ──────────────────────────────────────────────────────
            { name: "Neutrogena Face Wash", size: "100ml", sku: "PER-FCW-001", stock: 65, threshold: 10, product: prodMap["Face Wash"]._id },
            { name: "Neutrogena Face Wash", size: "150ml", sku: "PER-FCW-002", stock: 50, threshold: 8, product: prodMap["Face Wash"]._id },
            { name: "Himalaya Face Wash", size: "100ml", sku: "PER-FCW-003", stock: 80, threshold: 15, product: prodMap["Face Wash"]._id },
            { name: "Himalaya Face Wash", size: "200ml", sku: "PER-FCW-004", stock: 55, threshold: 10, product: prodMap["Face Wash"]._id },
            { name: "Cetaphil Face Wash", size: "125ml", sku: "PER-FCW-005", stock: 45, threshold: 8, product: prodMap["Face Wash"]._id },

            // ── Body Lotion ────────────────────────────────────────────────────
            { name: "Vaseline Lotion", size: "200ml", sku: "PER-BDL-001", stock: 70, threshold: 12, product: prodMap["Body Lotion"]._id },
            { name: "Vaseline Lotion", size: "400ml", sku: "PER-BDL-002", stock: 50, threshold: 8, product: prodMap["Body Lotion"]._id },
            { name: "Nivea Body Lotion", size: "200ml", sku: "PER-BDL-003", stock: 65, threshold: 10, product: prodMap["Body Lotion"]._id },
            { name: "Nivea Body Lotion", size: "400ml", sku: "PER-BDL-004", stock: 45, threshold: 8, product: prodMap["Body Lotion"]._id },

            // ── Body Wash ──────────────────────────────────────────────────────
            { name: "Dettol Body Wash", size: "250ml", sku: "PER-BDW-001", stock: 70, threshold: 12, product: prodMap["Body Wash"]._id },
            { name: "Dettol Body Wash", size: "500ml", sku: "PER-BDW-002", stock: 50, threshold: 8, product: prodMap["Body Wash"]._id },
            { name: "Dove Body Wash", size: "250ml", sku: "PER-BDW-003", stock: 60, threshold: 10, product: prodMap["Body Wash"]._id },
            { name: "Lifebuoy Body Wash", size: "250ml", sku: "PER-BDW-004", stock: 80, threshold: 15, product: prodMap["Body Wash"]._id },

            // ── Baby Care ──────────────────────────────────────────────────────
            { name: "Johnson Baby Lotion", size: "100ml", sku: "PER-BBY-001", stock: 60, threshold: 10, product: prodMap["Baby Lotion"]._id },
            { name: "Johnson Baby Lotion", size: "200ml", sku: "PER-BBY-002", stock: 45, threshold: 8, product: prodMap["Baby Lotion"]._id },
            { name: "Johnson Baby Lotion", size: "500ml", sku: "PER-BBY-003", stock: 30, threshold: 5, product: prodMap["Baby Lotion"]._id },

            // ── Cookware ───────────────────────────────────────────────────────
            { name: "Hawkins Pressure Cooker", size: "2L", sku: "HMK-CKW-001", stock: 20, threshold: 4, product: prodMap["Cookware"]._id },
            { name: "Hawkins Pressure Cooker", size: "3L", sku: "HMK-CKW-002", stock: 25, threshold: 5, product: prodMap["Cookware"]._id },
            { name: "Hawkins Pressure Cooker", size: "5L", sku: "HMK-CKW-003", stock: 15, threshold: 3, product: prodMap["Cookware"]._id },
            { name: "Prestige Non-stick Pan", size: "24cm", sku: "HMK-CKW-004", stock: 18, threshold: 4, product: prodMap["Cookware"]._id },

            // ── Dinnerware ─────────────────────────────────────────────────────
            { name: "Borosil Glass Set", size: "6pcs", sku: "HMK-DNW-001", stock: 30, threshold: 5, product: prodMap["Dinnerware"]._id },
            { name: "Cello Steel Plate Set", size: "6pcs", sku: "HMK-DNW-002", stock: 22, threshold: 4, product: prodMap["Dinnerware"]._id },
            { name: "Milton Bowl Set", size: "4pcs", sku: "HMK-DNW-003", stock: 18, threshold: 4, product: prodMap["Dinnerware"]._id },

            // ── Floor Cleaner ──────────────────────────────────────────────────
            { name: "Harpic Floor Cleaner", size: "500ml", sku: "HMK-CLN-001", stock: 100, threshold: 18, product: prodMap["Floor Cleaner"]._id },
            { name: "Harpic Floor Cleaner", size: "1L", sku: "HMK-CLN-002", stock: 85, threshold: 15, product: prodMap["Floor Cleaner"]._id },
            { name: "Lizol Citrus", size: "500ml", sku: "HMK-CLN-003", stock: 75, threshold: 12, product: prodMap["Floor Cleaner"]._id },
            { name: "Lizol Citrus", size: "1L", sku: "HMK-CLN-004", stock: 60, threshold: 10, product: prodMap["Floor Cleaner"]._id },

            // ── Dishwash ───────────────────────────────────────────────────────
            { name: "Vim Dishwash Bar", size: "155g", sku: "HMK-DSH-001", stock: 100, threshold: 18, product: prodMap["Dishwash"]._id },
            { name: "Vim Dishwash Bar", size: "300g", sku: "HMK-DSH-002", stock: 80, threshold: 15, product: prodMap["Dishwash"]._id },
            { name: "Pril Dishwash Liquid", size: "500ml", sku: "HMK-DSH-003", stock: 70, threshold: 12, product: prodMap["Dishwash"]._id },
            { name: "Pril Dishwash Liquid", size: "1L", sku: "HMK-DSH-004", stock: 50, threshold: 8, product: prodMap["Dishwash"]._id },
        ]);

        console.log("✅ Items seeded");
        console.log("\n🎉 Hierarchy Seeded Successfully: Category > Subcategory > Product > Item");

        process.exit();
    } catch (error) {
        console.error("❌ Seeding failed:", error.message);
        process.exit(1);
    }
};

seedHierarchy();
