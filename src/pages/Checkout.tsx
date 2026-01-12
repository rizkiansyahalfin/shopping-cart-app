import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';

const Checkout: React.FC = () => {
    const { clearCart } = useCart();
    const [isPaid, setIsPaid] = useState<boolean>(false);

    const handlePayment = () => {
        setIsPaid(true);
        clearCart();

        // Trigger confetti
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    };

    if (isPaid) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fadeIn">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">Thank you for your purchase. Your order has been confirmed.</p>
                <Link
                    to="/products"
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 border-b pb-4 dark:border-gray-700">Checkout</h1>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Payment Details</h2>
                <div className="space-y-4 mb-8">
                    <div className="p-4 border dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-sm">
                        This is a simulated checkout. No real payment will be processed.
                    </div>
                </div>

                <button
                    onClick={handlePayment}
                    className="w-full py-4 bg-black dark:bg-gray-900 text-white rounded-xl hover:bg-gray-800 dark:hover:bg-black transition-colors font-bold text-lg flex items-center justify-center gap-2"
                >
                    Pay Now
                </button>
            </div>
        </div>
    );
};

export default Checkout;
