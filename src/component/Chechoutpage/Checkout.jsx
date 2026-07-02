import React, { useEffect, useState, useCallback } from "react";
import { Minus, Plus, Trash, Heart, Copy, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function OrderModal({ orderNumber, copied, onCopy, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
      <div className="bg-white p-8 rounded-lg text-center max-w-md shadow-lg">
        <CheckCircle className="mx-auto w-16 h-16 text-green-500 mb-4" />
        <h2 className="text-xl font-bold mb-2">Thanks For Your Order</h2>
        <p className="text-gray-600 mb-4">
          We will deliver your order as soon as possible.<br />
          Please wait for your order to arrive at your home!
        </p>
        <div className="flex items-center justify-center mb-4 gap-2">
          <p className="font-semibold">Order Number:</p>
          <p className="text-lg font-bold">{orderNumber}</p>
          <button
            onClick={onCopy}
            className="p-1 border rounded hover:bg-gray-100"
            title="Copy Order Number"
            aria-label="Copy order number"
          >
            {copied ? (
              <CheckCircle className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
        <button
          onClick={onClose}
          className="bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700"
        >
          View My Order
        </button>
      </div>
    </div>
  );
}

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("E-Wallet");
  const [showModal, setShowModal] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [copied, setCopied] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // Load cart from localStorage saat mount
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(stored);
  }, []);

  const updateQuantity = useCallback(
    (id, delta) => {
      const updated = cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      );
      setCartItems(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    },
    [cartItems]
  );

  const removeItem = useCallback(
    (id) => {
      const updated = cartItems.filter((item) => item.id !== id);
      setCartItems(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    },
    [cartItems]
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  const today = new Date().toLocaleDateString("en-GB");
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 1);
  const formattedDelivery = estimatedDelivery.toLocaleDateString("en-GB");

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const randomOrder = `${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(
      10000 + Math.random() * 90000
    )}`;
    setOrderNumber(randomOrder);
    setShowModal(true);

    // Simpan order ke localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      orderId: randomOrder,
      date: new Date().toISOString(),
      status: "Waiting for Confirmation",
      items: cartItems,
      total: totalPrice,
      paymentMethod,
    };
    const updatedOrders = [...existingOrders, newOrder];
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    // Kosongkan cart
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  const handleCopyOrderNumber = () => {
    if (!orderNumber) return;
    navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setOrderNumber("");
    setCopied(false);
    navigate("/or");
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      {/* Delivery Address */}
      <section>
        <h2 className="text-xl font-bold mb-2">DELIVERY ADDRESS</h2>
        <div className="bg-gray-100 p-4 rounded">
          <p className="font-bold">
            NAME:{" "}
            <span className="font-normal">
              Kim Minji{" "}
              <span className="bg-black text-white text-xs px-2 py-1 ml-2 rounded">
                Default
              </span>
            </span>
          </p>
          <p className="font-bold mt-1">ADDRESS:</p>
          <p className="ml-4 whitespace-pre-line">
            Gedung Dea Tower II LT.5 Unit 503
            {"\n"}Kawasan Mega Kuningan
            {"\n"}Jl. Mega Kuningan Barat Kav. E4.3 No.1–2
            {"\n"}Jakarta Selatan 12950
          </p>
          <p className="mt-1 font-bold">
            PHONE: <span className="font-normal">+0833567821</span>
          </p>
          <button className="mt-2 border px-4 py-1 rounded hover:bg-gray-200">
            Change Address
          </button>
        </div>
      </section>

      {/* Cart & Summary */}
      <section className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <h2 className="text-xl font-bold mb-2">CART</h2>
          <p className="text-gray-500 mb-4">Estimated Delivery {formattedDelivery}</p>
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center mb-6">
                <input type="checkbox" checked readOnly aria-label={`Select ${item.title}`} />
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-32 h-32 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm">Men's Shoes</p>
                  <p className="text-sm text-gray-500">
                    White/Black | Size {item.size}
                  </p>
                  <p className="text-lg font-semibold mt-2">
                    IDR {item.price.toLocaleString()}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="border p-1 rounded"
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="border p-1 rounded"
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="border p-1 rounded"
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                    <button
                      className="border p-1 rounded"
                      aria-label={`Add ${item.title} to favorites`}
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="lg:w-1/3 border rounded p-6 h-fit lg:sticky top-24">
          <h2 className="text-xl font-bold mb-4">Summary</h2>
          <div className="space-y-2">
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
            <div className="flex justify-between items-center">
              <span>Payment Method</span>
              <select
                className="border rounded px-2 py-1"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                aria-label="Select payment method"
              >
                <option value="E-Wallet">E-Wallet</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
              </select>
            </div>
            <div className="flex justify-between">
              <span>Date Order</span>
              <span>{today}</span>
            </div>
            <div className="flex justify-between font-bold border-t pt-4">
              <span>Total</span>
              <span>IDR {totalPrice.toLocaleString()}</span>
            </div>
            <button
              onClick={handleCheckout}
              className={`w-full mt-4 py-3 rounded text-white ${
                cartItems.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              } transition`}
              disabled={cartItems.length === 0}
            >
              Check Out
            </button>
          </div>
        </div>
      </section>

      {/* Order Modal */}
      {showModal && (
        <OrderModal
          orderNumber={orderNumber}
          copied={copied}
          onCopy={handleCopyOrderNumber}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
