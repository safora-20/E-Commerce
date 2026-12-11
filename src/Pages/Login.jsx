import { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem("name", formData.name);
      localStorage.setItem("user", formData.email);
      localStorage.setItem("password", formData.password);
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
