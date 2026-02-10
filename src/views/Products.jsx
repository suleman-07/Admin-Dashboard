// views/Products.jsx
import React from 'react';
import ProductCard from '../components/ProductCard';

const products = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  price: (Math.random() * 200 + 10).toFixed(2),
  category: i % 2 === 0 ? "electronics" : "women's clothing",
  image: `https://via.placeholder.com/300x200?text=Product+${i + 1}`
}));

const Products = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Products</h2>
      <p className="text-sm text-gray-500 mb-6">All available products</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Products;
