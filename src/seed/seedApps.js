const dotenv = require("dotenv");
const connectDB = require("../config/db");
const App = require("../models/App");

dotenv.config();

const seedApps = async () => {
    try {
        await connectDB();

        await App.deleteMany();

        await App.insertMany([
            {
                appId: "ShelfWise",
                name: "ShelfWise",
                isSupporting: true,
                roles: ["associate", "manager"]
            },
            {
                appId: "Trackly",
                name: "Trackly",
                isSupporting: true,
                roles: ["associate"]
            },
            {
                appId: "FindMyDevice",
                name: "Find My Device",
                isSupporting: false,
                roles: ["associate", "manager", "admin"]
            },
            {
                appId: "PriceChecker",
                name: "Price Checker",
                isSupporting: false,
                roles: ["associate", "manager", "admin"]
            }
        ]);

        console.log("✅ Apps Seeded Successfully");

        process.exit();
    } catch (error) {
        console.error("❌ Seeding failed:", error.message);
        process.exit(1);
    }
};

seedApps();
