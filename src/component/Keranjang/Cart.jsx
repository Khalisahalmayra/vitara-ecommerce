import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash, Heart, Minus, Plus } from "lucide-react";
import { Navigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate()
  useEffect(() => {
    const cartFromStorage = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cartFromStorage);
  }, []);

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Left: Cart Items */}
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold mb-6">CART</h1>
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center border-b pb-6 mb-6"
            >
              <input type="checkbox" checked readOnly />
              <img
                src={item.thumbnail || item.image}
                alt={item.title}
                className="w-32 h-32 object-cover rounded"
              />
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-sm text-gray-500">Men's Shoes</p>
                <p className="text-sm text-gray-500 mb-1">
                  {item.color || "White/Black"} &nbsp;|&nbsp; Size {item.size}
                </p>
                <p className="font-bold text-lg mb-2">
                  IDR {item.price.toLocaleString()}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 border rounded"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-2">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 border rounded"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button className="p-1 border rounded ml-2">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <Trash className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right: Summary */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Summary</h1>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>IDR {totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated Delivery & Handling</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated Duties and Taxes</span>
            <span>–</span>
          </div>
          <div className="flex justify-between font-bold border-t pt-4">
            <span>Total</span>
            <span>IDR {totalPrice.toLocaleString()}</span>
          </div>
          <button onClick={()=> navigate("/co")}
          className="w-full bg-black text-white py-3 rounded mt-4 hover:bg-gray-800 transition">
            Check Out
          </button>
        </div>
      </div>

      {/* Back Link */}
      <div className="md:col-span-3 mt-10">
        <Link to="/hom" className="text-blue-600 hover:underline">
          ← Back to Homepage
        </Link>
      </div>
    </div>
  );
}
