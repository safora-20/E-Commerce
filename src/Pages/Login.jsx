import { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("user", email);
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
          {/* Email */}
          <div className="mb-5">
            <label
              className="block text-[#D4AF65] text-sm font-semibold mb-2"
              htmlFor="email"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
