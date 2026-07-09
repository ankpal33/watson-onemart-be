const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware FIRST
app.use(express.json());

// Routes AFTER middleware
const authRoutes = require("./routes/authRoutes");

const categoryRoutes = require("./routes/categoryRoutes");
const subcategoryRoutes = require("./routes/subcategoryRoutes");
const productRoutes = require("./routes/productRoutes");
const itemRoutes = require("./routes/itemRoutes");
const restockRoutes = require("./routes/restockRoutes");
const brokenProductRoutes = require("./routes/brokenProductRoutes");
const conversationRoutes = require("./routes/conversationRoutes");
const appRoutes = require("./routes/appRoutes");

app.use("/api/auth", authRoutes);

app.use("/api/categories", categoryRoutes);
app.use("/api/subcategories", subcategoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/restock", restockRoutes);
app.use("/api/broken-products", brokenProductRoutes);
app.use("/api/conversation", conversationRoutes);
app.use("/api/apps", appRoutes);

app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});