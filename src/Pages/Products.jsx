import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";

import api from "../api/ProductAPI";
import { Header } from "../components/Header";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // Fetch Products
  useEffect(() => {
    api
      .get()
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const filterProducts = useMemo(() => {
    console.log("Filtering Products...");

    return products.filter((product) => {
      const searchMatch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch = category === "all" || product.category === category;

      return searchMatch && categoryMatch;
    });
  }, [products, search, category]);

  function myOrders(product) {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

    const updatedOrders = [...savedOrders, product];

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    navigate("/orders");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* Header Section */}
      <div className="bg-[#111111] py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#D4AF65]">
          Our Products
        </h1>

        <p className="text-gray-400 mt-3">Discover our latest collection</p>

        {/* Search Input */}
        <div>
          <div className="relative w-full max-w-md mx-auto my-6">
            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111111] text-white py-3 pl-4 pr-12 rounded-xl border border-[#B08D45] outline-none focus:ring-2 focus:ring-[#D4AF65] placeholder-gray-400 transition"
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF65]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.197 5.197a7.5 7.5 0 0 0 10.606 10.606Z"
              />
            </svg>
          </div>
          <div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full max-w-md mx-auto mt-4 block p-3 rounded-xl text-amber-300 border-1 border-amber-200 outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="all">All Categories</option>
              <option value="men's clothing">Men's Clothing</option>
              <option value="women's clothing">Women's Clothing</option>
              <option value="jewelery">Jewelery</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>
        </div>

        {/* Products Count */}
        <h2 className="font-semibold mb-2 text-white">
          Products ({filterProducts.length})
        </h2>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filterProducts.length > 0 ? (
            filterProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200 group"
              >
                {/* Product Image */}
                <div className="h-64 flex items-center justify-center bg-white p-6">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* Product Description */}
                <div className="p-5">
                  <h3 className="text-gray-800 font-semibold text-lg line-clamp-2 min-h-14">
                    {product.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    {product.category}
                  </p>

                  {/* Price */}
                  <div className="flex items-center justify-between mt-5">
                    <span className="text-2xl font-bold text-[#B08D45]">
                      ${product.price}
                    </span>

                    <span className="text-yellow-500">
                      ★ {product.rating?.rate}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      navigate(`/products/${product.id}`, {
                        state: { product: product },
                      })
                    }
                    className="w-full mt-5 bg-[#111111] hover:bg-[#B08D45] text-[#D4AF65] hover:text-black font-semibold py-3 rounded-lg transition duration-300"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => myOrders(product)}
                    className="w-full mt-3 bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold py-3 rounded-lg transition"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h2 className="text-2xl font-bold text-gray-700">
                No Products Found!
              </h2>

              <p className="text-gray-500 mt-2">
                Try searching with another product name.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
