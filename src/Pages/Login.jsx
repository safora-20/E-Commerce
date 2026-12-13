import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [profilePicture, setProfilePicture] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleProfilePicture = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfilePicture(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem("name", formData.name);
      localStorage.setItem("user", formData.email);
      localStorage.setItem("profilePicture", profilePicture);

      const previousPage = location.state?.from?.pathname || "/dashboard";

      navigate(previousPage, { replace: true });
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111111] px-4">
      <div className="w-full max-w-md bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#D4AF65] mb-3">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-sm">Login to your account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="flex flex-col items-center mb-7">
            <label
              htmlFor="profilePicture"
              className="relative cursor-pointer group"
            >
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="Profile preview"
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#D4AF65] shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-300 border-4 border-[#D4AF65] flex items-center justify-center shadow-lg">
                  <span className="text-gray-500 text-5xl">👤</span>
                </div>
              )}

              <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <span className="text-white text-sm font-semibold">
                  Upload Photo
                </span>
              </div>
            </label>

            <input
              id="profilePicture"
              type="file"
              accept="image/*"
              onChange={handleProfilePicture}
              className="hidden"
            />

            <p className="text-gray-400 text-sm mt-3">
              Click the picture to upload
            </p>
          </div>

          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65]"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="email"
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65]"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65]"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center mb-4">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#D4AF65] hover:bg-[#B08D45] text-[#111111] font-bold py-3 rounded-lg transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-7">
          Welcome to our E-Commerce Store
        </p>
      </div>
    </div>
  );
}

export default Login;
