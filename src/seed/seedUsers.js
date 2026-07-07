const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();

const seedUsers = async () => {

    try {

        await connectDB();

        // Delete existing users
        await User.deleteMany();

        // Hash passwords
        const adminPassword = await bcrypt.hash("admin123", 10);
        const managerPassword = await bcrypt.hash("manager123", 10);
        const associatePassword = await bcrypt.hash("associate123", 10);

        await User.insertMany([
            {
                name: "System Admin",
                email: "admin@onemart.com",
                password: adminPassword,
                role: "admin"
            },
            {
                name: "Store Manager",
                email: "manager@onemart.com",
                password: managerPassword,
                role: "manager"
            },
            {
                name: "Anne",
                email: "anne@onemart.com",
                password: associatePassword,
                role: "associate"
            },
            {
                name: "John",
                email: "john@onemart.com",
                password: associatePassword,
                role: "associate"
            }
        ]);

        console.log("✅ Users Seeded Successfully");

        process.exit();

    } catch (error) {

        console.error(error);

        process.exit(1);

    }

};

seedUsers();