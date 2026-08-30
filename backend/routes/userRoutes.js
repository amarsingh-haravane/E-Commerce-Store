const express = require("express");

const {
    registerUser,
    loginUser,
} = require("../controllers/userController");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();


// Register
router.post(
    "/register",
    registerUser
);


// Login
router.post(
    "/login",
    loginUser
);


// Profile
router.get(
    "/profile",
    protect,
    (req, res) => {
        res.json({
            message:
                "You can access this protected route",
            user: req.user,
        });
    }
);


module.exports = router;