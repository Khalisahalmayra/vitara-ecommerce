import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Section2() {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [clickedCartId, setClickedCartId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/products/category/mens-shoes"
        );
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error("Gagal fetch produk:", err);
      }
    };
    fetchProducts();
  }, []);

  const handleNext = () => {
    if (startIndex + 3 < products.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  const handleCartClick = (e, product) => {
    e.stopPropagation();
    setClickedCartId(product.id);

    // Ambil data dari localStorage
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setTimeout(() => setClickedCartId(null), 300);
  };

  const carouselProducts = products.slice(startIndex, startIndex + 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold text-red-600 mb-6">SALE FOR TODAY</h2>

      <div className="relative">
        <div className="flex overflow-hidden gap-4">
          {carouselProducts.map((product) => (
            <div
              key={`carousel-${product.id}`}
              onClick={() => handleProductClick(product)}
              className="w-[31%] flex-shrink-0 rounded-lg p-3 shadow-sm cursor-pointer border border-gray-200 hover:border-gray-400 transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-64 object-cover rounded-md"
              />
              <h3 className="mt-3 font-semibold text-base">{product.title}</h3>
              <p className="text-sm truncate">{product.description}</p>
              <p className="text-sm text-gray-500">Stock: {product.stock}</p>
              <p className="mt-1 font-bold">IDR {product.price.toLocaleString()}</p>
              <div className="flex justify-end mt-2">
                <ShoppingCart
                  onClick={(e) => handleCartClick(e, product)}
                  className={`w-5 h-5 cursor-pointer transition-transform duration-300 
                    hover:text-black ${clickedCartId === product.id ? "scale-125 text-gray-600" : ""}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6 gap-4">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full border shadow hover:bg-gray-300"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-full border shadow hover:bg-gray-300"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
