import { useNavigate } from "react-router";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-[#D4AF65] mb-4">Dashboard</h1>

      <p className="text-gray-400 mb-6">Welcome to your Dashboard!</p>

      <button
        onClick={handleLogout}
        className="bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold px-6 py-3 rounded-lg transition"
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
