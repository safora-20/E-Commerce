import { useParams, useLocation } from "react-router";

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();

  const product = location.state?.product;

  if (!product) {
    return <h1>Product Not Found!</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <img
          src={product.image}
          alt={product.title}
          className="h-64 mx-auto object-contain"
        />

        <h1 className="text-3xl font-bold mt-6">{product.title}</h1>

        <p className="text-gray-500 mt-3">Product ID: {id}</p>

        <p className="mt-4 text-gray-600">{product.description}</p>

        <p className="text-xl font-bold text-[#B08D45] mt-5">
          ${product.price}
        </p>

        <p className="mt-2">Category: {product.category}</p>

        <p className="mt-2">Rating: ★ {product.rating?.rate}</p>
      </div>
    </div>
  );
};

export default ProductDetails;
