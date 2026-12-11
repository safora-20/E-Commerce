import { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [profilePicture, setProfilePicture] = useState("");

  const navigate = useNavigate();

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
      alert("Please select an image file.");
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

    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem("name", formData.name);
      localStorage.setItem("user", formData.email);
      localStorage.setItem("profilePicture", profilePicture);

      navigate("/dashboard");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111111] px-4">
      <div className="w-full max-w-md bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-2xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#D4AF65] mb-3">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-sm">Login to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          {/* Profile Picture */}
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
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-20 h-20 text-gray-500"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2ZM4 21a8 8 0 0 1 16 0H4Z"
                      clipRule="evenodd"
                    />
                  </svg>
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

          {/* Full Name */}
          <div className="mb-5">
            <label
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
              htmlFor="name"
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
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65] transition"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
              htmlFor="email"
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
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65] transition"
            />
          </div>

          {/* Password */}
          <div className="mb-7">
            <label
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
              htmlFor="password"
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
              className="w-full bg-[#111111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF65] focus:ring-1 focus:ring-[#D4AF65] transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#D4AF65] hover:bg-[#B08D45] text-[#111111] font-bold py-3 rounded-lg transition duration-300 shadow-lg"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-7">
          Welcome to our E-Commerce Store
        </p>
      </div>
    </div>
  );
}

export default Login;
