// views/AddProductView.jsx
import React from 'react';
import AddProduct from '../components/AddProduct';
import { PlusCircle } from "lucide-react";
const AddProductView = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-semibold text-gray-800 dark:text-white">
          <PlusCircle className="w-6 h-6 text-blue-600" />
          Add Product
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Add new products to the inventory.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AddProduct />
      </div>
    </div>
  );
};

export default AddProductView;
