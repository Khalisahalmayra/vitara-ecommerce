import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // tambah useNavigate
import { Star, Heart } from "lucide-react";

export default function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();  // inisialisasi navigate
  const product = location.state?.product;

  const [mainImage, setMainImage] = useState(product?.images?.[0] || "");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product || !product.images) {
    return <div className="p-4">Loading...</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }

    const cartItem = {
      id: Date.now(),
      productId: product.id,
      title: product.title,
      price: product.price,
      size: selectedSize,
      quantity,
      thumbnail: product.images[0],
    };

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = [...existingCart, cartItem];
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert("Item added to cart!");
  };

  // Fungsi baru untuk Buy Now: langsung navigasi ke checkout dengan produk sekarang
  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }

    const checkoutItem = {
      productId: product.id,
      title: product.title,
      price: product.price,
      size: selectedSize,
      quantity,
      thumbnail: product.images[0],
    };

    // Kirim data ke halaman checkout lewat state
    navigate("/co", { state: { checkoutItem } });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Left: Image Gallery */}
      <div className="flex gap-4">
        <div className="flex flex-col gap-2 w-24">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="thumbnail"
              className={`w-24 h-24 object-cover border rounded cursor-pointer ${
                mainImage === img ? "border-black" : "border-gray-300"
              }`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
        <div className="flex-1">
          <img
            src={mainImage}
            alt={product.title}
            className="w-full h-[500px] object-cover rounded"
          />
        </div>
      </div>

      {/* Right: Product Info */}
      <div>
        <h2 className="text-xl text-gray-500">{product.category}</h2>
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <p className="text-xl font-semibold text-gray-900 mb-4">
          IDR {product.price.toLocaleString()}
        </p>

        {/* Size Selector */}
        <div className="mb-4">
          <p className="font-semibold mb-1">Select Size</p>
          <div className="flex flex-wrap gap-2">
            {["EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"].map(
              (size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border px-3 py-1 rounded hover:bg-gray-100 ${
                    selectedSize === size ? "bg-black text-white" : ""
                  }`}
                >
                  {size}
                </button>
              )
            )}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="px-3 py-1 border rounded"
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            onClick={() => setQuantity((prev) => prev + 1)}
            className="px-3 py-1 border rounded"
          >
            +
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded border ${
              isFavorite ? "bg-red-100 border-red-500" : "border-black"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-black"
              }`}
            />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-black text-white py-3 rounded"
          >
            Add To Cart
          </button>
          <button
            onClick={handleBuyNow} // pakai fungsi baru ini
            className="flex-1 border border-black py-3 rounded"
          >
            Buy Now
          </button>
        </div>

        <div className="mb-4">
          <h3 className="font-bold mb-1">View Product Details</h3>
          <p className="text-sm text-gray-700">{product.description}</p>
        </div>

        <div className="mb-2">
          <h3 className="font-bold">Free Delivery and Returns</h3>
        </div>

        <div className="flex items-center gap-1">
          <h3 className="font-bold">Reviews</h3>
          <span>(0)</span>
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-black text-black" />
          ))}
        </div>
      </div>
    </div>
  );
}
