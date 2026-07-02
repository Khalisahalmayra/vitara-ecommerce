import React, { useState } from "react";
import { Pencil, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex bg-white text-black relative">
      {/* Sidebar */}
      <aside className="w-64 border-r p-6">
        <h2 className="text-2xl font-bold mb-8">Settings</h2>
        <nav className="space-y-4">
          <div className="bg-gray-100 py-2 px-4 rounded font-medium">Account</div>
          <div className="text-gray-600 hover:text-black cursor-pointer">Notifications</div>
          <div className="text-gray-600 hover:text-black cursor-pointer">My Order</div>
          <div className="text-gray-600 hover:text-black cursor-pointer">Privacy</div>
          <div
            onClick={() => setShowLogoutModal(true)}
            className="text-gray-600 hover:text-black cursor-pointer flex items-center gap-2"
          >
            Log Out <LogOut className="w-4 h-4" />
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-4">Account Settings</h1>
        <p className="mb-8">Your Personal Info</p>

        {/* Profile Picture */}
        <div className="flex items-center gap-6 mb-10">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <div>
            <button className="text-sm text-blue-500 hover:underline block">
              Upload new picture
            </button>
            <button className="text-sm text-red-500 hover:underline block">
              Remove
            </button>
          </div>
        </div>

        {/* Info Table */}
        <div className="space-y-6 text-sm w-full max-w-xl">
          {[
            { label: "Name", value: "Kim Minji" },
            { label: "Date Of Birth", value: "7 May 2004" },
            { label: "Gender", value: "Female" },
            { label: "Email", value: "k******i@gmail.com" },
            { label: "Password", value: "••••••••" },
            { label: "Phone", value: "+0833567821" },
            {
              label: "Address",
              value:
                "Gedung Dea Tower II LT.5 Unit 503\nKawasan Mega Kuningan\nJl. Mega Kuningan Barat Kav. E4.3 No.1–2\nJakarta Selatan 12950",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="border-b pb-2 flex justify-between items-start gap-4"
            >
              <div className="w-32 font-medium">{item.label}</div>
              <div className="flex-1 whitespace-pre-line">{item.value}</div>
              {item.label === "Password" ? (
                <button className="text-xs border px-2 py-1 rounded hover:bg-gray-100">
                  Change Password
                </button>
              ) : item.label === "Address" ? (
                <button className="text-xs border px-2 py-1 rounded hover:bg-gray-100">
                  Change Address
                </button>
              ) : (
                <Pencil className="w-4 h-4 text-gray-500 hover:text-black cursor-pointer" />
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h2 className="text-lg font-semibold mb-4 text-center">Confirm Logout</h2>
            <p className="text-sm text-gray-600 text-center mb-6">
              Are you sure you want to log out?
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
