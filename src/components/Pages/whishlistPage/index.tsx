import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  TrashIcon,
  HeartIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

const WishlistPage: React.FC = () => {
  const [wishlistItems, setWishlistItems] = useState<Service[]>([]);

  // Load wishlist from localStorage
  useEffect(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) setWishlistItems(JSON.parse(storedWishlist));
  }, []);

  const removeItem = (id: string) => {
    const updatedWishlist = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-50 px-4 md:px-8 py-6">
      <div className="flex items-center gap-2 justify-center mb-6">
        <HeartIcon className="w-8 h-8 text-pink-600 animate-pulse" />
        <h1 className="text-3xl font-extrabold text-pink-700">
          Your Wishlist
        </h1>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center text-gray-500 mt-10 flex flex-col items-center gap-4">
          <img
            src="/assets/empty.png"
            alt="Empty Wishlist"
            className="w-48 h-48 object-contain opacity-70"
          />
          <p className="text-base font-semibold">No favorites added yet!</p>
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 shadow transition transform hover:-translate-y-0.5"
          >
            Explore Services
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {wishlistItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="bg-white rounded-2xl shadow-2xl p-4 flex flex-col items-center hover:shadow-3xl transition relative"
              >
                <img
                  src={item.image || "/assets/default-cart.png"}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-xl shadow-lg mb-3"
                />
                <h2 className="text-lg font-semibold text-gray-800 text-center">
                  {item.name}
                </h2>
                <p className="text-gray-600 text-sm text-center mt-1 mb-2">
                  {item.description}
                </p>
                <span className="font-bold text-pink-600 text-lg mb-3">
                  ${item.price}
                </span>

                <motion.button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 shadow-lg transition transform hover:scale-105"
                  whileTap={{ scale: 0.95 }}
                >
                  <TrashIcon className="w-5 h-5 inline-block mr-1" />
                  Remove
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
