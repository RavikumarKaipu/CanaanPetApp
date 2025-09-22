import React, { useState, ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react"; // Eye icons
import { User } from "../../types/User";
import { API } from "../../../api";

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { username, password } = loginData;

    if (!username || !password) {
      setErrors("⚠️ Both fields are required.");
      return;
    }

    try {
      setLoading(true);
      setErrors(null);

      const response = await axios.post(API.login(), { username, password });
      const { user, token } = response.data;

      Cookies.set("token", token, { expires: 7, secure: true, sameSite: "strict" });
      if (user?.id) localStorage.setItem("userId", user.id.toString());

      onLoginSuccess({ ...user, token });
      navigate("/");
    } catch (err: any) {
      setErrors(err.response?.data?.error || "❌ Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-1/2 bg-black text-white flex flex-col justify-center items-center px-10"
      >
        <h1 className="text-4xl font-extrabold mb-4">Welcome Back!</h1>
        <p className="text-lg opacity-90 text-center">
          Log in to continue exploring your personalized dashboard.
        </p>
      </motion.div>

      {/* Right Section */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{background:'var(--blue)'}}
        className="w-1/2 bg-gray-100 flex justify-center items-center pt-10"
      >
        <div className=" p-10 rounded-2xl shadow-2xl w-full max-w-md">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-bold mb-6 text-center text-white"
          >
            Login
          </motion.h1>
          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              name="username"
              value={loginData.username}
              onChange={handleChange}
              placeholder="Username"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <div className="relative">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type={showPassword ? "text" : "password"}
                name="password"
                value={loginData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </span>
            </div>
            {errors && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-orange-500 text-md"
              >
                {errors}
              </motion.p>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-black text-white font-semibold rounded-md hover:bg-gray-900 transition"
            >
              {loading ? "Logging in..." : "Login"}
            </motion.button>
          </form>
          <p className="mt-4 text-center text-sm">
            <span
              className="text-blue-600 cursor-pointer text-white"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </span>
          </p>
          <p className="mt-2 text-center text-md">
            Don’t have an account?{" "}
            <span
              className="text-white font-bold cursor-pointer"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
           <p className="mt-2 text-center text-md">
            Got to
            <span
              className="text-white font-bold cursor-pointer"
              onClick={() => navigate("/")}
            >
              HomePage
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
