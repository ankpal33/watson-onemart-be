const App = require("../models/App");

// GET /api/apps?role=associate
const getApps = async (req, res) => {
    try {
        const { role } = req.query;

        const filter = role ? { roles: role } : {};

        const apps = await App.find(filter).select("-__v");

        return res.status(200).json(apps);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getApps };
