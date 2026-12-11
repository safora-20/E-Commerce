import { useEffect, useState } from "react";
import api from "../api/ProductAPI";
import Header from "../components/Header";

const Products = () => {
  const [products, setProducts] = useState([]);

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

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="bg-[#111111] py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#D4AF65]">
          Our Products
        </h1>

        <p className="text-gray-400 mt-3">Discover our latest collection</p>
      </div>

      {/* Products */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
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

              {/* Product description */}
              <div className="p-5">
                <h3 className="text-gray-800 font-semibold text-lg line-clamp-2 min-h-14">
                  {product.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2">{product.category}</p>

                {/* Price */}
                <div className="flex items-center justify-between mt-5">
                  <span className="text-2xl font-bold text-[#B08D45]">
                    ${product.price}
                  </span>

                  <span className="text-yellow-500">
                    ★ {product.rating?.rate}
                  </span>
                </div>

                {/* Button */}
                <button className="w-full mt-5 bg-[#111111] hover:bg-[#B08D45] text-[#D4AF65] hover:text-black font-semibold py-3 rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
