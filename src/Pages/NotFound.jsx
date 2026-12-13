import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-[#D4AF65]">404</h1>

        <h2 className="text-3xl font-bold mt-4">Page Not Found</h2>

        <p className="text-gray-400 mt-3">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold px-8 py-3 rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
