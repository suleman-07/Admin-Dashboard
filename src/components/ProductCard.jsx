// components/ProductCard.jsx
import React, { useState, useEffect, use } from "react";

const ProductCard = ({ product, onDelete, onUpdate, fetchProducts}) => {
  const [categories, setCategories] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [openDialog, setopenDialog] = useState(false);

  const [formData, setformData] = useState({
    title: "",
    price: "",
    disPrice: "",
    category: "",
    image: "",
  });

  // fetching Categories

  const fetchCategories = async () => {
    setFetching(true);
    try {
      const res = await fetch("http://localhost:3000/api/getcategory");
      const data = await res.json();
      if (res.ok) {
        setCategories(data);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setFetching(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);


  // keep form data in sync
  useEffect(() => {
    setformData({
      title: product.title,
      price: product.price,
      disPrice: product.disPrice,
      category: product.category,
      image: product.image,
    });
  }, [product]);

  const updateProduct = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/updateproduct/${product._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        console.error("Update failed:", data);
        return;
      }
      fetchProducts();
      onUpdate(data);
      fetch // Notify parent about the update
      console.log("Product updated successfully:", data);
      setopenDialog(false); // close modal

    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/deleteproduct/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Product deleted successfully!");
        onDelete(product._id);  // Notify parent about the deletion

      } else {
        alert(data.error || "Failed to delete product.");
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm hover:shadow-lg transition">

      {/* IMAGE */}
      <div className="relative h-44 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="object-contain h-full"
        />

        {/* ACTION BUTTONS */}
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            onClick={() => setopenDialog(true)}
            className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full hover:bg-blue-700 transition"
          >
            Edit
          </button>

          <button
            onClick={() => deleteProduct(product._id || product.id)}
            className="bg-red-500 text-white text-xs px-3 py-1 rounded-full hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-4">
        <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-1">
          {product.title}
        </h3>

        <p className="text-sm text-gray-500 dark:text-gray-300">
          {product.category}
        </p>

        {/* PRICES */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-gray-500 line-through text-sm">
            ${product.price}
          </span>

          <span className="text-lg font-bold text-green-600">
            ${product.disPrice}
          </span>
        </div>
      </div>

      {/* MODAL */}
      {openDialog && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl w-[480px]">

            <h2 className="text-xl font-bold mb-5 text-gray-800 dark:text-white">
              Edit Product
            </h2>

            {["title", "price", "disPrice", "image"].map((field) => (
              <div key={field} className="mb-4">
                <label className="block mb-1 text-gray-100 text-sm font-medium capitalize">
                  {field}
                </label>
                <input
                  type="text"
                  value={formData[field]}
                  onChange={(e) =>
                    setformData({ ...formData, [field]: e.target.value })
                  }
                  required
                  className="w-full border text-gray-200 border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2
            focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}

            {/* ✅ CATEGORY SELECT FIELD */}
            <div className="mb-4">
              <label className="block mb-1 text-gray-100 text-sm font-medium">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setformData({ ...formData, category: e.target.value })
                }
                required
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2
          bg-white dark:bg-gray-700 text-gray-900 dark:text-white
          focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Category</option>

                {categories.map((cat) => (
                  <option key={cat._id || cat.id} value={cat.title}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setopenDialog(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={updateProduct}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );  

};

export default ProductCard;
