// components/AddProduct.jsx
import React, { useState, useEffect } from 'react';
import {
  Package,
  DollarSign,
  Tag,
  Image as ImageIcon,
  Plus,
  Info
} from "lucide-react";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    title: '',
    disPrice: '',
    price: '',
    category: '',
    image: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [categories, setCategories] =useState([])
  const [fetching, setFetching] = useState()


      const fetchCategories = async () => {
        setFetching(true);
        try {
            const res = await fetch("http://localhost:3000/api/getcategory");
            const data = await res.json();
            if (res.ok) {
                setCategories(data); 
            } else {
                console.error(data.error || "Error fetching categories");
            }
        } catch (err) {
            console.error("Error: ", err.message);
        } finally {
            setFetching(false);
        }
    };
        useEffect(() => {
            fetchCategories();
        }, []);

       

  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.disPrice || !formData.price || !formData.category || !formData.image) {
      setMessage({ type: 'error', text: 'All fields are required!' });
      return;
    }

    if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      setMessage({ type: 'error', text: 'Please enter a valid price!' });
      return;
    }

    // Validate URL
    try {
      new URL(formData.image);
    } catch (error) {
      setMessage({ type: 'error', text: 'Please enter a valid image URL!' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Prepare data for API
      const productData = {
        title: formData.title,
        disPrice: parseFloat(formData.disPrice),
        price: parseFloat(formData.price),
        category: formData.category,
        image: formData.image
      };

      console.log('Sending data:', productData);

      // API Call to your backend
      const response = await fetch('http://localhost:3000/api/addproduct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData)
      });

      const data = await response.json();

      console.log('Response:', data);

      if (response.ok) {
        setMessage({ 
          type: 'success', 
          text: 'Product added successfully to MongoDB!' 
        });
        
        // Reset form
        setFormData({
          title: '',
          disPrice: '',
          price: '',
          category: '',
          image: ''
        });
      } else {
        setMessage({ 
          type: 'error', 
          text: data.message || 'Failed to add product!' 
        });
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Network error! Please check your backend server.' 
      });
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

 return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      
      {/* Header */}
      <h3 className="flex items-center gap-2 text-lg font-semibold mb-6 dark:text-white">
        <Package className="w-5 h-5 text-blue-600" />
        Add New Product
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Product Title */}
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Product Title *
          </label>
          <div className="relative">
            <Package className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
              focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter product title"
              required
            />
          </div>
        </div>

        {/* Discount Price */}
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Discount Price *
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="number"
              name="disPrice"
              value={formData.disPrice}
              onChange={handleInputChange}
              step="0.01"
              min="0"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
              focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        {/* Actual Price */}
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Actual Price *
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              step="0.01"
              min="0"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
              focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Category *
          </label>
          <div className="relative">
            <Tag className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
              focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Image URL *
          </label>
          <div className="relative">
            <ImageIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
              bg-white dark:bg-gray-700 text-gray-900 dark:text-white
              focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-colors
          ${loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
          } text-white`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Adding Product...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add Product
            </>
          )}
        </button>
      </form>

      {/* Tips */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h4 className="flex items-center gap-2 text-sm font-medium dark:text-gray-300">
          <Info className="w-4 h-4 text-blue-500" />
          Tips
        </h4>
        <ul className="text-xs text-gray-600 dark:text-gray-400 mt-2 space-y-1">
          <li>• Use direct image URLs (.jpg, .png, .webp)</li>
          <li>• All fields are required</li>
          <li>• Price must be a valid number</li>
        </ul>
      </div>
    </div>
  );
};

export default AddProduct;