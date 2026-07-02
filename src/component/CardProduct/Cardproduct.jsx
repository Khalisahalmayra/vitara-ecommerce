// src/components/CardProduct.jsx
import { ShoppingCart } from "lucide-react";

export default function Cardproduct({ product, isSelected, onProductClick, onCartClick, isCartClicked }) {
  return (
    <div
      onClick={() => onProductClick(product.id)}
      className={`rounded-lg p-3 shadow-sm cursor-pointer transition-all duration-200
        ${isSelected ? "border border-gray-500" : "border border-gray-200"}
        hover:border-gray-400`}
    >
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-64 object-contain rounded-md"
      />
      <h3 className="mt-3 font-semibold text-base line-clamp-2">{product.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
      <p className="mt-1 font-bold">IDR. {Number(product.price * 16000).toLocaleString()}</p>
      <div className="flex justify-end mt-2">
        <ShoppingCart
          onClick={(e) => onCartClick(e, product.id)}
          className={`w-5 h-5 cursor-pointer transition-transform duration-300 
            hover:text-black ${isCartClicked ? "scale-125 text-gray-600" : ""}`}
        />
      </div>
    </div>
  );
}
