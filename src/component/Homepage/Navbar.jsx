import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Search,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const [showCategory, setShowCategory] = useState(false);
  const [showBrands, setShowBrands] = useState(false);

  const categories = [
    "Sepatu",
    "Tas",
    "Baju",
    "Aksesoris",
    "Bola",
    "Alat Gym",
    "Matras Yoga",
    "Rak Dumbbell",
    "Botol Minum",
    "Pelindung Lutut",
  ];

  const brands = [
    "Nike",
    "Adidas",
    "Puma",
    "Reebok",
    "New Balance",
    "Under Armour",
    "Asics",
    "Mizuno",
    "Converse",
    "Fila",
    "Diadora",
  ];

  return (
    <header className="relative flex items-center justify-between p-4 border-b shadow-sm bg-white z-50">
      {/* Logo */}
      <a href="#" className="text-2xl font-extrabold text-black">
        VITARA
      </a>

      {/* Search Bar */}
      <div className="flex-1 mx-6 max-w-xl">
        <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
          <Search className="w-4 h-4 text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search"
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Navigation + Icons */}
      <div className="flex items-center space-x-6 relative">
        <nav className="hidden md:flex space-x-6 font-medium">
          <a
            href="#"
            className="hover:font-bold hover:text-black transition-colors"
          >
            Home
          </a>

          {/* Category Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowCategory(true)}
            onMouseLeave={() => setShowCategory(false)}
          >
            <button className="hover:font-bold flex items-center gap-1">
              Category 
            </button>
            {showCategory && (
              <ul className="absolute top-full left-0 bg-white shadow-lg rounded-md w-72 grid grid-cols-2 gap-2 p-4 z-50">
                {categories.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-2 hover:bg-gray-100 hover:text-black hover:font-bold rounded cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Brands Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowBrands(true)}
            onMouseLeave={() => setShowBrands(false)}
          >
            <button className="hover:font-bold flex items-center gap-1">
              Brands 
            </button>
            {showBrands && (
              <ul className="absolute top-full left-0 bg-white shadow-lg rounded-md w-72 grid grid-cols-2 gap-2 p-4 z-50">
                {brands.map((brand) => (
                  <li
                    key={brand}
                    className="px-3 py-2 hover:bg-gray-100 hover:text-black hover:font-bold rounded cursor-pointer"
                  >
                    {brand}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        {/* Icons */}
        <Heart
          className="w-6 h-6 cursor-pointer text-black hover:text-red-500"
          strokeWidth={2}
        />
        <ShoppingCart
          onClick={() => navigate("/cart")}
          className="w-6 h-6 cursor-pointer text-black hover:text-blue-500"
          strokeWidth={2}
        />

        {/* Profile */}
        <div
          className="flex items-center space-x-1 cursor-pointer"
          onClick={() => navigate("/pro")}
        >
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt="Profile"
            className="w-8 h-8 rounded-full"
          />
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
