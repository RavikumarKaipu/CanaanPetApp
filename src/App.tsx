import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Home from "./components/Home";
import ProfileDetails from "./components/ProfileDetails";
import PetProfileForm from "./components/Pages/Profile";
import Footer from "./components/Footer";
import Login from "./components/Pages/Login";
import Signup from "./components/Pages/Signup";
import Navbar from "./components/Navbar";
import ForgotPassword from "./components/Pages/ForgotPassword";
import { User } from "../src/components/types/User";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CartPage from "./components/Pages/cart";
import WishlistPage from "./components/Pages/whishlistPage";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<User | null>(null);

  const navigate = useNavigate();
  const location = useLocation(); // get current route

  const handleLoginSuccess = (user: User) => {
    setIsLoggedIn(true);
    setUserData(user);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    navigate("/");
  };

  // Hide Navbar and Footer for login and signup pages
  const hideNavFooter = location.pathname === "/login" || location.pathname === "/signup" || location.pathname==="/forgot-password";

  return (
    <>
      {!hideNavFooter && <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />}

      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/signup" element={<Signup onSignupSuccess={setUserData} />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/whishlist" element={<WishlistPage />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword onBack={() => navigate("/login")} />}
          />
          <Route
            path="/profile/:id"
            element={
              <div className="min-h-screen flex flex-col items-center py-10 px-4">
                <div className="w-full max-w-3xl">
                  {userData && <ProfileDetails userId={userData.id} />}
                </div>
              </div>
            }
          />
          <Route
            path="/profile-form"
            element={
              <div className="min-h-screen flex flex-col items-center py-10 px-4">
                <div className="w-full max-w-3xl">
                  {userData && (
                    <PetProfileForm
                      user={userData as User & { id: string | number }}
                    />
                  )}
                </div>
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      {!hideNavFooter && <Footer />}

      {/* WhatsApp Floating Button using MUI */}
      <div className="fixed bottom-5 right-5 z-50">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform transform hover:scale-110"
        >
          <WhatsAppIcon style={{ fontSize: 28 }} />
        </a>
      </div>
    </>
  );
};

export default App;
