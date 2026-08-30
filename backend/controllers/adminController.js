const Product = require("../models/Product");
const Order = require("../models/Order");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
    try {
        const productCount =
            await Product.countDocuments();

        const orderCount =
            await Order.countDocuments();

        const userCount =
            await User.countDocuments();

        const salesResult =
            await Order.aggregate([
                {
                    $match: {
                        isPaid: true,
                    },
                },
                {
                    $group: {
                        _id: null,
                        totalSales: {
                            $sum: "$totalPrice",
                        },
                    },
                },
            ]);

        const totalSales =
            salesResult.length > 0
                ? salesResult[0].totalSales
                : 0;

        res.status(200).json({
            productCount,
            orderCount,
            userCount,
            totalSales,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    getDashboardStats,
};