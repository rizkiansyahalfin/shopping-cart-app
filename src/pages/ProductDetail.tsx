import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Star, ArrowLeft, ShoppingCart } from 'lucide-react';

import { Product } from '../types';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const { addToCart } = useCart();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 dark:border-indigo-400"></div>
        </div>
    );

    if (!product) return <div className="text-center py-10">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/products" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
            </Link>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 p-8">
                    <div className="flex items-center justify-center p-8 bg-gray-50 rounded-xl">
                        <img
                            src={product.image}
                            alt={product.title}
                            className="max-h-[400px] object-contain mix-blend-multiply"
                        />
                    </div>

                    <div className="flex flex-col justify-center">
                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-wide uppercase mb-2">
                            {product.category}
                        </span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 lh-tight">
                            {product.title}
                        </h1>

                        <div className="flex items-center mb-6">
                            <div className="flex text-yellow-500">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-5 h-5 ${i < Math.round(product.rating?.rate || 0) ? 'fill-current' : 'text-gray-300 dark:text-gray-600'}`}
                                    />
                                ))}
                            </div>
                            <span className="ml-2 text-gray-500 dark:text-gray-400 font-medium">
                                {product.rating?.rate} ({product.rating?.count} reviews)
                            </span>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-8 mt-auto">
                            <span className="text-4xl font-bold text-gray-900 dark:text-white">
                                ${product.price}
                            </span>
                            <button
                                onClick={() => addToCart(product)}
                                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
