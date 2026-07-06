require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const summarizeRoute =
    require("./routes/summarize");

const app = express();

app.use(cors());

app.use(
    express.json({
        limit: "50mb"
    })
);

app.use(express.static(
    path.join(__dirname, "public")
));

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        model:
            process.env.OLLAMA_MODEL ||
            "qwen3:8b"
    });
});

app.use(
    "/api/summarize",
    summarizeRoute
);

app.get("/", (req, res) => {
    res.json({
        name: "CRIB",
        status: "running"
    });
});

const PORT =
    process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(
        `CRIB running on port ${PORT}`
    );
});