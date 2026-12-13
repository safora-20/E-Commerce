import { Link } from "react-router";
import { Header } from "../components/Header";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />

      <main className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-[#D4AF65]">
            Welcome to My Store
          </h1>

          <p className="text-gray-300 text-lg mt-5">
            Discover quality products at the best prices.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold px-8 py-3 rounded-lg transition"
          >
            Explore Products
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;
