import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  PlusIcon,
  MinusIcon,
  TrashIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  quantity: number;
}

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<Service[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCartItems(JSON.parse(storedCart));
  }, []);

  const removeItem = (id: string) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (id: string) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const decreaseQty = (id: string) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 px-4 md:px-8 py-6">
      <div className="flex items-center gap-2 justify-center mb-6">
        <ShoppingCartIcon className="w-8 h-8 text-blue-600 animate-bounce" />
        <h1 className="text-3xl font-extrabold text-blue-700">
          Your Booked Services
        </h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500 mt-10 flex flex-col items-center gap-4">
          <img
            src="/assets/empty.png"
            alt="Empty Cart"
            className="w-48 h-48 object-contain opacity-70"
          />
          <p className="text-base font-semibold">No services booked yet!</p>
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow transition transform hover:-translate-y-0.5"
          >
            Book Now
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-3 max-h-[70vh] overflow-y-auto">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className="bg-white rounded-xl shadow-lg p-3 flex items-center gap-3 hover:shadow-xl transition relative"
                >
                  <img
                    src={item.image || "/assets/default-cart.png"}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg shadow"
                  />
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                    <p className="text-gray-600 text-xs my-1">{item.description}</p>

                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-full shadow-inner">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="p-1 hover:bg-gray-200 rounded-full transition"
                        >
                          <MinusIcon className="w-4 h-4 text-gray-700" />
                        </button>
                        <span className="font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="p-1 hover:bg-gray-200 rounded-full transition"
                        >
                          <PlusIcon className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>
                      <span className="font-bold text-blue-600 text-sm">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    onClick={() => removeItem(item.id)}
                    className="ml-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 shadow transition"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <motion.div
            className="w-full lg:w-1/3 bg-white rounded-xl shadow-lg p-4 h-max sticky top-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Items:</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="flex justify-between text-gray-700 mb-4">
              <span>Total:</span>
              <span className="font-bold text-blue-600 text-lg">${total}</span>
            </div>
            <button className="w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700 shadow transform hover:-translate-y-0.5 transition">
              Proceed to Checkout
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
