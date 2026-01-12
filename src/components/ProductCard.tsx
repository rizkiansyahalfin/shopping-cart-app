import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group flex flex-col h-full border border-gray-100 dark:border-gray-700">
            <div className="relative pt-[100%] bg-white p-4">
                <img
                    src={product.image}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/product/${product.id}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-sm line-clamp-2 mb-2 h-10">
                        {product.title}
                    </h3>
                </Link>
                <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400 text-xs">
                        {'★'.repeat(Math.round(product.rating?.rate || 0))}
                        <span className="text-gray-300 dark:text-gray-600">{'★'.repeat(5 - Math.round(product.rating?.rate || 0))}</span>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">({product.rating?.count})</span>
                </div>
                <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="p-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:text-white transition-all duration-200 active:scale-95"
                        title="Add to Cart"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
