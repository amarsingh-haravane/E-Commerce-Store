import { useEffect, useState } from "react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminOrders = () => {
    const { token } = useAuth();

    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await API.get(
                "/orders/admin",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setOrders(response.data);
        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to load orders"
            );
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [token]);

    const markPaid = async (id) => {
        try {
            const response = await API.put(
                `/orders/${id}/pay`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === id
                        ? response.data
                        : order
                )
            );
        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to mark order as paid"
            );
        }
    };

    const markDelivered = async (id) => {
        try {
            const response = await API.put(
                `/orders/${id}/deliver`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === id
                        ? response.data
                        : order
                )
            );
        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to mark order as delivered"
            );
        }
    };

    return (
        <div>
            <h1>Manage Orders</h1>

            {error && <p>{error}</p>}

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id}>
                        <h2>
                            Order #{order._id}
                        </h2>

                        <p>
                            Customer:{" "}
                            {order.user?.name}
                        </p>

                        <p>
                            Email:{" "}
                            {order.user?.email}
                        </p>

                        <p>
                            Total: ₹
                            {order.totalPrice}
                        </p>

                        <p>
                            Paid:{" "}
                            {order.isPaid
                                ? "Yes"
                                : "No"}
                        </p>

                        {!order.isPaid && (
                            <button
                                onClick={() =>
                                    markPaid(
                                        order._id
                                    )
                                }
                            >
                                Mark Paid
                            </button>
                        )}

                        <p>
                            Delivered:{" "}
                            {order.isDelivered
                                ? "Yes"
                                : "No"}
                        </p>

                        {!order.isDelivered && (
                            <button
                                onClick={() =>
                                    markDelivered(
                                        order._id
                                    )
                                }
                            >
                                Mark Delivered
                            </button>
                        )}

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
};

export default AdminOrders;