const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;
const NEWS_API_KEY = process.env.NEWS_API_KEY;

// 🔹 Route top headlines
app.get("/top-headlines", async (req, res) => {
    try {
        const response = await axios.get(
            "https://newsapi.org/v2/top-headlines",
            {
                params: {
                    country: "us",
                    category: "general",
                    apiKey: NEWS_API_KEY
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        res.status(500).json({
            error: error.response?.data || error.message
        });
    }
});

// 🔹 Route recherche
app.get("/search", async (req, res) => {
    const query = req.query.q;

    try {
        const response = await axios.get(
            "https://newsapi.org/v2/everything",
            {
                params: {
                    q: query,
                    language: "en",
                    apiKey: NEWS_API_KEY
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        res.status(500).json({
            error: error.response?.data || error.message
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

