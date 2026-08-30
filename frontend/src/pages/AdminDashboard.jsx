import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
    const { token } = useAuth();

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get(
                    "/admin/dashboard",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                setStats(response.data);
            } catch (error) {
                console.error(error);

                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchStats();
        }
    }, [token]);

    if (loading) {
        return (
            <div>
                <h1>Admin Dashboard</h1>
                <p>Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <h1>Admin Dashboard</h1>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Admin Dashboard</h1>

            <hr />

            <h2>Statistics</h2>

            <div>
                <h3>Products</h3>
                <p>
                    {stats?.productCount ?? 0}
                </p>
            </div>

            <div>
                <h3>Orders</h3>
                <p>
                    {stats?.orderCount ?? 0}
                </p>
            </div>

            <div>
                <h3>Users</h3>
                <p>
                    {stats?.userCount ?? 0}
                </p>
            </div>

            <div>
                <h3>Total Sales</h3>
                <p>
                    ₹{stats?.totalSales ?? 0}
                </p>
            </div>

            <hr />

            <h2>Product Management</h2>

            <Link to="/admin/products">
                Manage Products
            </Link>

            <hr />

            <h2>Order Management</h2>

            <Link to="/admin/orders">
                Manage Orders
            </Link>
        </div>
    );
};

export default AdminDashboard;