
const express = require("express");

const {
    register,
    login,
    getMe
} = require("../controllers/authController");

const {
    protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", (req, res, next) => {
    if (process.env.ALLOW_REGISTRATION !== "true") {
        return res.status(403).json({
            success: false,
            message: "Registration is currently disabled"
        });
    }

    next();
}, register);


router.post("/login", login);
router.get("/me", protect, getMe);

module.exports = router;
