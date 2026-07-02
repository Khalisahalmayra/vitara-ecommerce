import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
export default function MyOrder() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const ordersFromStorage = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(ordersFromStorage);
  }, []);

  const handleDeleteOrder = (index) => {
    const updatedOrders = [...orders];
    updatedOrders.splice(index, 1);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString("id-ID");
    const formattedTime = date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${formattedDate} ${formattedTime}`;
  };

  if (orders.length === 0) {
    return <p className="text-center mt-10">You have no orders yet.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
        <Link to="/hom" className="text-blue-600 hover:underline">
        &larr; Back to Products
      </Link>
      <h2 className="text-3xl font-bold mb-6 text-[#262D63]">My Orders</h2>
      {orders.map((order, index) => (
        <div key={order.orderId || index} className="mb-8 border rounded-md p-4 shadow-md">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">Order ID:</span>
            <span>{order.orderId}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold">Date:</span>
            <span>{formatDateTime(order.date)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="font-semibold">Status:</span>
            <span>{order.status}</span>
          </div>
          <div className="mb-4">
            <span className="font-semibold">Items:</span>
            <ul className="list-disc list-inside">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.title} — Qty: {item.quantity} — Rp
                  {(item.price * item.quantity).toLocaleString("id-ID")}
                </li>
              ))}
            </ul>
          </div>
          <p className="font-semibold">
            Total: IDR {(order.total ?? 0).toLocaleString("id-ID")}
          </p>

          <button
            onClick={() => handleDeleteOrder(index)}
            className="mt-4 text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-600 hover:text-white"
          >
            Delete Order
          </button>
        </div>
      ))}
    </div>
  );
}
