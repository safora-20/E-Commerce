import { useEffect, useState } from "react";
import { HeaderMainApp } from "../components/Header.jsx";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div className="min-h-screen bg-black p-8">
      <HeaderMainApp />
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {orders.map((order, index) => (
            <div
              key={`${order.id}-${index}`}
              className="bg-white p-5 rounded-xl shadow"
            >
              <img
                src={order.image}
                alt={order.title}
                className="h-48 w-full object-contain"
              />

              <h2 className="font-bold mt-4">{order.title}</h2>
              <p className="text-gray-600">${order.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
