import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <section>
      <nav className="bg-white shadow-sm w-full">
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between px-4 py-4">
          {/* Logo */}
          <a href="#" className="text-2xl font-extrabold text-black">
            VITARA
          </a>

          {/* Menu */}
          <div
            className="w-full md:flex md:items-center md:justify-center md:w-auto mt-4 md:mt-0"
            id="navbar-menu"
          >
            <ul className="flex flex-col md:flex-row md:space-x-6 font-medium text-[#262D63]">
              <li>
                <a href="#" className="py-2 md:py-0 hover:text-black hover:font-bold rounded cursor-pointer">
                  Sale
                </a>
              </li>
              <li>
                <a href="#" className="py-2 md:py-0 hover:text-black hover:font-bold rounded cursor-pointer">
                  Trending
                </a>
              </li>
              <li>
                <a href="#" className="py-2 md:py-0 hover:text-black hover:font-bold rounded cursor-pointer">
                  Category
                </a>
              </li>
            </ul>

            {/* Search */}
            <div className="relative my-4 md:my-0 md:mx-6 w-full md:w-64">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-gray-300 focus:border-gray-300 bg-white"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="w-4 h-4 text-black"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4z"
                  />
                </svg>
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">

              {/* Cart */}
              <ShoppingCart
                className="w-6 h-6 text-black cursor-pointer hover:text-blue-500"
                strokeWidth={2}
              />
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
