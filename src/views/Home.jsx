import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [sampleProducts, setsampleProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/getproducts");
      const data = await res.json();
      if (res.ok) setsampleProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Callback to pass to child
  const removeProductFromState = (id) => {
    setsampleProducts((prev) => prev.filter(p => p._id !== id));
  };

  const updateProductInState = (updatedProduct) => {
    setsampleProducts((prev) =>
      prev.map(p => (p._id === updatedProduct._id ? updatedProduct : p))
    );
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Home</h2>
      <p className="text-sm text-gray-500 mb-6">Overview. Featured products:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
        {sampleProducts.map((p) => (
          <ProductCard
            key={p._id}
            product={p}
            fetchProducts={fetchProducts}
            onDelete={removeProductFromState}
            onUpdate={updateProductInState}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
