// components/ProductCard.tsx
"use client";

import { ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import { Product } from '@/components/data/Product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = () => {
    // Add to cart logic here
    console.log(`Added ${product.name} to cart`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      {/* Product Image */}
      <div className="relative h-64 w-full overflow-hidden bg-gray-100">
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              product.badge === "Sale" 
                ? "bg-red-500 text-white" 
                : product.badge === "New" 
                ? "bg-green-500 text-white" 
                : "bg-blue-500 text-white"
            }`}>
              {product.badge}
            </span>
          </div>
        )}
        
        {/* Product Image using Next.js Image component */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 bg-white p-3 rounded-full shadow-lg hover:bg-blue-50 transition-colors hover:scale-110"
        >
          <ShoppingCart className="h-5 w-5 text-gray-700" />
        </button>
      </div>
      
      {/* Product Details */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {product.category}
          </span>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 h-12">
          {product.name}
        </h3>
        
        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
        
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.price > 50 && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all transform group-hover:scale-105"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}