import React, { useState, ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff } from "lucide-react"; // 👈 import icons
import { API } from "../../../api";
import { User } from "../../types/User";

interface SignupProps {
  onSignupSuccess?: (user: User) => void;
}

const passwordRules = [
  { id: 1, label: "At least 8 characters", test: (pw: string) => pw.length >= 8 },
  { id: 2, label: "At least one uppercase letter", test: (pw: string) => /[A-Z]/.test(pw) },
  { id: 3, label: "At least one number", test: (pw: string) => /\d/.test(pw) },
  { id: 4, label: "At least one special character (!@#$%^&*)", test: (pw: string) => /[!@#$%^&*]/.test(pw) },
];

const Signup: React.FC<SignupProps> = ({ onSignupSuccess }) => {
  const navigate = useNavigate();
  const [signupData, setSignupData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 👇 Eye toggle states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { fullName, username, email, password, confirmPassword } = signupData;

    if (!fullName || !username || !email || !password || !confirmPassword) {
      setErrors("⚠️ All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setErrors("⚠️ Passwords do not match.");
      return;
    }

    const allValid = passwordRules.every((rule) => rule.test(password));
    if (!allValid) {
      setErrors("⚠️ Password does not meet all security requirements.");
      return;
    }

    try {
      setLoading(true);
      setErrors(null);

      const response = await axios.post(API.signup(), {
        fullName,
        username,
        email,
        password,
      });
      const user: User = response.data.user;
      if (onSignupSuccess) onSignupSuccess(user);

      navigate("/profile-form", { state: { user } });
    } catch (err: any) {
      setErrors(err.response?.data?.error || "❌ Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side */}
      <div className="hidden md:flex w-1/2 bg-black from-blue-700 to-blue-400 text-white flex-col items-center justify-center p-12">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Welcome to <br/>CANAAN Pet World
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg text-center max-w-md"
        >
          Create your account and join the journey of love, care, and companionship with your pets.
        </motion.p>
      </div>

      {/* Right side */}
      <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center" style={{background:'var(--blue)'}}>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          
          className=" p-8 rounded-xl shadow-lg w-full max-w-md"
        >
          <h1 className="text-3xl font-bold mb-6 text-center text-white">
            Sign Up
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="fullName"
              value={signupData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <input
              type="text"
              name="username"
              value={signupData.username}
              onChange={handleChange}
              placeholder="Username"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <input
              type="email"
              name="email"
              value={signupData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />

            {/* Password with eye toggle */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={signupData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Dynamic password validation */}
            <AnimatePresence>
              {signupData.password && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm space-y-1"
                >
                  {passwordRules.map((rule) => {
                    const valid = rule.test(signupData.password);
                    return (
                      <motion.p
                        key={rule.id}
                        className={`flex items-center ${
                          valid ? "text-green-400" : "text-red-400"
                        }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {valid ? "✅" : "❌"} {rule.label}
                      </motion.p>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Confirm Password with eye toggle */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={signupData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {errors && <p className="text-orange-500 text-md">{errors}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-black text-white font-semibold rounded-md hover:bg-gray-900 transition"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>
          <p className="mt-4 text-center text-md font-bold text-black">
            Already have an account?{" "}
            <span
              className="text-white font-bold cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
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
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
