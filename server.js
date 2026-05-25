const express = require("express");

const dotenv = require("dotenv");

const cors = require("cors");

const connectDB = require("./config/db");

const loggerMiddleware = require("./middleware/loggerMiddleware");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(loggerMiddleware);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Fitness API is healthy",
        timestamp: new Date().toISOString()
    });
});

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/challenges", require("./routes/challengeRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
