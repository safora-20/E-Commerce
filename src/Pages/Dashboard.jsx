import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { HeaderMainApp } from "../components/Header";

function Dashboard() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    const savedName = localStorage.getItem("name");
    const savedEmail = localStorage.getItem("user");
    const savedProfile = localStorage.getItem("profilePicture");

    setUserName(savedName || "");
    setUserEmail(savedEmail || "");
    setProfilePicture(savedProfile || "");
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <HeaderMainApp />

        {/* Profile Card */}
        <div className="bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex flex-col items-center">
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="User profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-[#D4AF65] mb-5"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center mb-5">
                <span className="text-gray-500 text-5xl">👤</span>
              </div>
            )}

            <h2 className="text-2xl font-bold text-[#D4AF65]">
              Your Profile Information
            </h2>

            <p className="text-gray-300 mt-3">Name: {userName}</p>

            <p className="text-gray-400 mt-2">Email: {userEmail}</p>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Products Card */}
          <div className="bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-[#D4AF65]">Total Products</h2>

            <p className="text-4xl font-bold mt-4">20</p>

            <p className="text-gray-400 mt-2">Products available in store</p>
          </div>

          {/* Orders Card */}
          <div className="bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-[#D4AF65]">Total Orders</h2>

            <p className="text-4xl font-bold mt-4">8</p>

            <p className="text-gray-400 mt-2">Orders placed</p>
          </div>

          {/* Status Card */}
          <div className="bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-[#D4AF65]">Account Status</h2>

            <p className="text-green-400 text-2xl font-bold mt-4">Active</p>

            <p className="text-gray-400 mt-2">Your account is active</p>
          </div>
        </div>

        {/* Products Button */}
        <div className="mt-10 text-center">
          <button
            onClick={() => navigate("/products")}
            className="bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold px-8 py-3 rounded-lg transition"
          >
            View Products
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
