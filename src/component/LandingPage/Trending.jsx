import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";

export default function Trending() {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null); // Untuk border abu-abu
  const [clickedCartId, setClickedCartId] = useState(null); // Untuk zoom animasi

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products/category/mens-shoes");
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Gagal fetch produk:", error);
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

  const handleProductClick = (id) => {
    setSelectedId(id);
  };

  const handleCartClick = (e, id) => {
    e.stopPropagation();
    setClickedCartId(id);
    setTimeout(() => setClickedCartId(null), 300);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold mb-6">TRENDING NOW</h2>
      <div className="relative">
        <div className="flex justify-center overflow-hidden gap-4">
          {products.slice(startIndex, startIndex + 3).map((product) => (
            <div
              key={`${product.id}-${startIndex}`}
              onClick={() => handleProductClick(product.id)}
              className={`w-[31%] flex-shrink-0 rounded-lg p-3 shadow-sm cursor-pointer transition-all duration-200
                ${selectedId === product.id ? "border border-gray-500" : "border border-gray-200"}
                hover:border-gray-400`}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-80 h-80 object-cover rounded-md"
              />
              <h3 className="mt-3 font-semibold text-base">{product.title}</h3>
              <p className="text-sm line-clamp-2">{product.description}</p>
              <p className="mt-1 font-bold">IDR {product.price.toLocaleString()}</p>
              <div className="flex justify-end mt-2">
                <ShoppingCart
                  onClick={(e) => handleCartClick(e, product.id)}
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
