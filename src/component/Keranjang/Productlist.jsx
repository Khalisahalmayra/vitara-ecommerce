import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Section4() {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [clickedCartId, setClickedCartId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(
          "https://dummyjson.com/products/category/mens-shoes"
        );
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Gagal fetch produk:", error);
      }
    }
    fetchProducts();
  }, []);

  const handleNext = () => {
    if (startIndex + 3 < products.length) {
      setStartIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => prev - 1);
    }
  };

  // Navigasi ke halaman detail produk dengan kirim objek product
  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  // Tambah produk ke keranjang di localStorage
  const handleCartClick = (e, product) => {
    e.stopPropagation(); // Cegah event click bubbling ke produk

    setClickedCartId(product.id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const foundIndex = cart.findIndex((item) => item.productId === product.id);

    if (foundIndex >= 0) {
      cart[foundIndex].quantity += 1;
    } else {
      cart.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        quantity: 1,
        image: product.thumbnail,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setTimeout(() => setClickedCartId(null), 300);
  };

  // Produk untuk carousel (3 produk mulai dari startIndex)
  const carouselProducts = products.slice(startIndex, startIndex + 3);
  // Produk untuk grid (3 produk terakhir)
  const gridProducts = products.slice(-3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold mb-6">TRENDING</h2>

      {/* Carousel controls */}
      <div className="flex justify-between mb-4">
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className="p-2 border rounded disabled:opacity-50"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={handleNext}
          disabled={startIndex + 3 >= products.length}
          className="p-2 border rounded disabled:opacity-50"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Carousel Produk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {carouselProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="rounded-lg p-3 shadow-sm cursor-pointer border border-gray-200 hover:border-gray-400 transition"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h3 className="mt-3 font-semibold text-base">{product.title}</h3>
            <p className="text-sm">{product.description}</p>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            <p className="mt-1 font-bold">IDR {product.price.toLocaleString()}</p>
            <div className="flex justify-end mt-2">
              <ShoppingCart
                onClick={(e) => handleCartClick(e, product)}
                className={`w-5 h-5 cursor-pointer transition-transform duration-300 hover:text-black ${
                  clickedCartId === product.id ? "scale-125 text-gray-600" : ""
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Grid Produk Terakhir */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
        {gridProducts.map((product) => (
          <div
            key={`grid-${product.id}`}
            onClick={() => handleProductClick(product)}
            className="rounded-lg p-3 shadow-sm cursor-pointer border border-gray-200 hover:border-gray-400 transition"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h3 className="mt-3 font-semibold text-base">{product.title}</h3>
            <p className="text-sm">{product.description}</p>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            <p className="mt-1 font-bold">IDR {product.price.toLocaleString()}</p>
            <div className="flex justify-end mt-2">
              <ShoppingCart
                onClick={(e) => handleCartClick(e, product)}
                className={`w-5 h-5 cursor-pointer transition-transform duration-300 hover:text-black ${
                  clickedCartId === product.id ? "scale-125 text-gray-600" : ""
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
