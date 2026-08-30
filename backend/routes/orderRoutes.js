const express = require("express");

const {
    createOrder,
    getOrderById,
    getMyOrders,
    getAllOrders,
    updateOrderToPaid,
    updateOrderToDelivered,
} = require("../controllers/orderController");


const {
    protect,
    admin,
} = require("../middleware/authMiddleware");


const router = express.Router();


// Create order
router.post(
    "/",
    protect,
    createOrder
);


// User's orders
router.get(
    "/myorders",
    protect,
    getMyOrders
);


// Admin - all orders
// IMPORTANT: this MUST come before /:id
router.get(
    "/admin",
    protect,
    admin,
    getAllOrders
);


// Single order
router.get(
    "/:id",
    protect,
    getOrderById
);

router.put(
    "/:id/pay",
    protect,
    admin,
    updateOrderToPaid
);

router.put(
    "/:id/deliver",
    protect,
    admin,
    updateOrderToDelivered
);


module.exports = router;