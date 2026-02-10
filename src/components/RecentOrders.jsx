// components/RecentOrders.jsx
import React from 'react';
import { useState, useEffect } from 'react';

const RecentOrders = () => {
  const [orders, setOrders] = useState([]);




  useEffect(() => {
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/getorders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.log("Error fetching orders:", error);
    }
  };

  fetchOrders();
}, []);

 

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
  <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
    Orders
  </h2>

  {orders.length === 0 ? (
    <p className="text-gray-500">No orders found</p>
  ) : (
    <div className="space-y-3">
      {orders.map((order, index) => (
        <div
          key={order._id}
          className="flex justify-between items-center border-b pb-2"
        >
          {/* Left side */}
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white">
              Order #{index + 1}
            </p>
            <p className="text-xs text-gray-500">
              {order.name}
            </p>
          </div>

          {/* Right side */}
          <p className="font-semibold text-gray-800 dark:text-white">
            Rs {order.g}
          </p>
        </div>
      ))}
    </div>
  )}
</div>

  );
};

export default RecentOrders;