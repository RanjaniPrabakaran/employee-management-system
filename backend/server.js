
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");


require("dotenv").config();

const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            scriptSrc: [
                "'self'",
                "https://cdn.jsdelivr.net"
            ],
            scriptSrcAttr: ["'unsafe-inline'"],
            styleSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://cdn.jsdelivr.net"
            ],
            fontSrc: [
                "'self'",
                "https://cdn.jsdelivr.net"
            ]
        }
    }
}));

app.use(express.json({ limit: "20kb" }));

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many requests. Try again later."
    }
});

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);



app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is healthy"
    });
});
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);


app.use(express.static(
    path.join(__dirname, "../frontend"),
    { index: false }
));

app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../frontend/login.html")
    );
});


if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
    console.error("Required environment variables are missing");
    process.exit(1);
}

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
