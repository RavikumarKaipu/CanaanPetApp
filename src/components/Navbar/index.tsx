import React, { useState, useRef, useEffect } from "react";
import { UserCircleIcon } from "@heroicons/react/24/solid";
import { HeartIcon, ShoppingBagIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export interface NavbarProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  userId?: string | number;
  onShowProfile?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  isLoggedIn,
  userId,
  onLogout,
  onShowProfile,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const navItems = [
    { key: "dogs", label: "Dogs", options: ["Dog Food", "Dog Toys", "Dog Accessories"] },
    { key: "cats", label: "Cats", options: ["Cat Food", "Cat Toys", "Cat Litter"] },
    { key: "huft", label: "HUFT Hub", options: ["Blog", "Pet Care Tips", "Stories"] },
    { key: "pharmacy", label: "Pharmacy", options: ["Medicines", "Supplements", "Health Products"] },
  ];

  const services = [
    "Pet Grooming",
    "Veterinary Care",
    "Pet Accessories",
    "Healthy Food",
    "Pet Training"
  ];

  const searchPlaceholders = [
    "Services",
    "Pets",
    "Food",
    "Accessories",
    "Tips"
  ];

  const [serviceIndex, setServiceIndex] = useState(0);
  const [placeholderText, setPlaceholderText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [typingForward, setTypingForward] = useState(true);
  const finalUserId = userId || localStorage.getItem("userId");

  // Typing animation for placeholder
  useEffect(() => {
    const currentKeyword = searchPlaceholders[placeholderIndex];
    let charIndex = typingForward ? 0 : currentKeyword.length;

    const interval = setInterval(() => {
      if (typingForward) {
        setPlaceholderText(currentKeyword.slice(0, charIndex + 1));
        charIndex++;
        if (charIndex === currentKeyword.length) {
          setTypingForward(false);
        }
      } else {
        setPlaceholderText(currentKeyword.slice(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          setTypingForward(true);
          setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
        }
      }
    }, 150);

    return () => clearInterval(interval);
  }, [placeholderIndex, typingForward]);

  // Rotate services
  useEffect(() => {
    const interval = setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [services.length]);

  // Cart/Wishlist counts
  const updateCounts = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setCartCount(cart.length);
    setWishlistCount(wishlist.length);
  };

  useEffect(() => {
    updateCounts();
    const handleStorageChange = () => updateCounts();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="font-sans text-sm shadow-md bg-white sticky top-0 z-50">
      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 py-3 h-28 relative">
        {/* Left Section */}
        <div className="flex items-center gap-5">
          <img
            src="/assets/logo.webp"
            alt="logo"
            className="h-20 w-20 rounded-full cursor-pointer"
            onClick={() => navigate("/")}
          />
          <div className="relative w-64 md:w-80">
            <input
              type="text"
              placeholder={`Search for ${placeholderText}`}
              className="pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-100 transition placeholder-opacity-70 duration-300"
            />
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Center Magical Heading */}
        <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
          <motion.h1
            className="text-3xl font-extrabold tracking-wider"
            style={{ color: "var(--blue)", fontFamily: "'Poppins','Segoe UI',sans-serif" }}
          >
            {"CANAAN PET CARE".split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <div
            className="relative flex items-center gap-1 text-gray-800 cursor-pointer hover:text-pink-600"
            onClick={() => navigate("/whishlist")}
          >
            <HeartIcon className="w-5 h-5" />
            <span>Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold rounded-full px-1.5">
                {wishlistCount}
              </span>
            )}
          </div>

          <div
            className="relative flex items-center gap-1 text-gray-800 cursor-pointer hover:text-blue-600"
            onClick={() => navigate("/cart")}
          >
            <ShoppingBagIcon className="w-5 h-5" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full px-1.5">
                {cartCount}
              </span>
            )}
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              style={{ backgroundColor: "var(--blue)" }}
              className="flex items-center gap-2 text-white px-4 py-2 rounded-full font-semibold"
              onClick={() => setShowProfileMenu((prev) => !prev)}
            >
              <UserCircleIcon className="w-6 h-6" /> {isLoggedIn ? "Account" : "Login/Sign Up"}
            </button>

            {showProfileMenu && (
              <ul className="absolute right-0 top-full mt-1 bg-white border border-gray-300 rounded-lg shadow-md min-w-[150px] z-50">
                {isLoggedIn ? (
                  <>
                    <Link to={`/profile/${finalUserId}`}>
                      <li className="px-4 py-2 cursor-pointer hover:bg-blue-200 hover:text-blue-700" onClick={() => onShowProfile && onShowProfile()}>Profile</li>
                    </Link>
                    <li className="px-4 py-2 cursor-pointer hover:bg-blue-200 hover:text-blue-700">Settings</li>
                    <li className="px-4 py-2 cursor-pointer text-red-600 font-bold hover:bg-red-100" onClick={onLogout}>Logout</li>
                  </>
                ) : (
                  <>
                    <Link to="/login"><li className="px-4 py-2 cursor-pointer hover:bg-blue-200 hover:text-blue-700">Login</li></Link>
                    <Link to="/signup"><li className="px-4 py-2 cursor-pointer hover:bg-blue-200 hover:text-blue-700">Signup</li></Link>
                  </>
                )}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
      <div className="flex items-center justify-between px-8 py-2 relative" style={{ backgroundColor: "var(--blue)" }}>
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <div
              key={item.key}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.key)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 text-white font-medium"
                onClick={() => setActiveDropdown((prev) => (prev === item.key ? null : item.key))}
              >
                {item.label}{" "}
                <span className={`text-xs transition-transform duration-200 ${activeDropdown === item.key ? "rotate-180 text-blue-300" : ""}`}>
                  ▼
                </span>
              </button>

              {activeDropdown === item.key && (
                <ul className="absolute top-full left-0 bg-white text-gray-700 rounded-lg shadow-lg min-w-[160px] mt-1 z-50">
                  {item.options.map((option) => (
                    <li
                      key={option}
                      className="px-4 py-2 hover:bg-blue-200 hover:text-blue-700 cursor-pointer"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-50">
          <span className="text-white text-sm font-medium">We offer services:</span>
          <div className="relative flex items-center" style={{ minHeight: "1.5rem" }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={serviceIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-sm font-semibold absolute left-0"
                style={{ color: "yellow", minWidth: "max-content", fontFamily: "'Poppins','Segoe UI',sans-serif" }}
              >
                {services[serviceIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
