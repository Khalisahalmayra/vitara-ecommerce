import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Section4() {
  const [products, setProducts] = useState([]);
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

  // Fungsi pindah ke halaman detail product
  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  // Fungsi tambah ke keranjang dan simpan di localStorage
  const handleCartClick = (e, product) => {
    e.stopPropagation();
    setClickedCartId(product.id);

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingIndex = cart.findIndex((item) => item.productId === product.id);

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += 1;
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

  // Ambil 3 produk terakhir sebagai contoh grid
  const gridProducts = products.slice(-3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold mb-6">TRENDING</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
        {gridProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="rounded-lg p-3 shadow-sm cursor-pointer transition-all duration-200 border border-gray-200 hover:border-gray-400"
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
