import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Background from "../../assets/image/background login register.png"

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{backgroundImage: `url(${Background})`}}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg w-full max-w-xl text-white">
        <h1 className="text-3xl font-bold text-center">VITARA</h1>
        <p className="text-center text-gray-300">Sport Style, Sport Life!</p>
        <h2 className="text-2xl font-bold text-center mt-6 mb-4">
          Hey, Welcome Back!
        </h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border border-white bg-transparent rounded focus:outline-none"
          />
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full p-3 border border-white bg-transparent rounded focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full p-3 border border-white bg-transparent rounded focus:outline-none"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-white bg-transparent rounded focus:outline-none"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create Password"
              className="w-full p-3 border border-white bg-transparent rounded focus:outline-none pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="text-right text-sm text-white">
            Alredy a Member?{" "}
            <a href="#" className="text-red-600 font-semibold">
              Login
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded mt-4 font-semibold hover:bg-gray-200 transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
