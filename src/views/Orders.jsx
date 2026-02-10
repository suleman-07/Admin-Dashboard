// views/Orders.jsx
import React, { useState, useEffect } from 'react';


const Orders = () => {
    const [sampleOrders, setsamplaeOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);


    useEffect(() => {
        const fetchOrders = async () => {
            const response = await fetch("http://localhost:3000/api/orders");
            const data = await response.json();

            setsamplaeOrders(data.orders); // ⭐ IMPORTANT
        };

        fetchOrders();
    }, []);

    console.log("Sample Orders", sampleOrders);




return (
  <div>
    {/* HEADER */}
    <div className="mb-5">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Orders
      </h2>
      <p className="text-sm text-gray-500">
        Recent orders overview
      </p>
    </div>

    {/* TABLE CARD */}
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-sm text-gray-500 dark:text-gray-300 border-b dark:border-gray-700">
              <th className="py-4 px-4">#</th>
              <th className="py-4 px-4 text-left">Customer</th>
              <th className="py-4 px-4 text-left">Contact</th>
              <th className="py-4 px-4">Total</th>
              <th className="py-4 px-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {sampleOrders.map((o, idx) => (
              <React.Fragment key={o._id}>
                {/* ROW */}
                <tr className="text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="py-4 px-4 text-center">
                    {idx + 1}
                  </td>

                  <td className="py-4 px-4 font-medium text-gray-800 dark:text-white">
                    {o.customerName || "N/A"}
                  </td>

                  <td className="py-4 px-4 text-sm">
                    <div>{o.customerEmail || "N/A"}</div>
                    <div className="text-xs text-gray-400">{o.phone || "—"}</div>
                  </td>

                  <td className="py-4 px-4 font-semibold text-green-600 text-center">
                    ${o.amount}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() =>
                        setSelectedOrder(
                          selectedOrder?._id === o._id ? null : o
                        )
                      }
                      className="px-4 py-1.5 rounded-full text-sm font-medium
                      bg-blue-600 text-white hover:bg-blue-700 transition"
                    >
                      {selectedOrder?._id === o._id ? "Hide" : "View"}
                    </button>
                  </td>
                </tr>

                {/* EXPANDED VIEW */}
                {selectedOrder?._id === o._id && (
                  <tr className="bg-gray-50 dark:bg-gray-700">
                    <td colSpan={5} className="p-5">
                      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border dark:border-gray-600">

                        <div className="mb-3">
                          <h4 className="font-semibold text-gray-800 dark:text-white">
                            Order Items
                          </h4>
                          <p className="text-xs text-gray-500">
                            Shipping: {selectedOrder.customer_details?.address?.line1 || "N/A"}
                          </p>
                        </div>

                        <div className="space-y-2">
                          {selectedOrder.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex justify-between text-sm bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2"
                            >
                              <span className="font-medium text-gray-100">
                                {item.title}
                              </span>
                              <span className="text-gray-500">
                                Qty: {item.quantity}
                              </span>
                            </div>
                          ))}
                        </div>

                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

};

export default Orders;
