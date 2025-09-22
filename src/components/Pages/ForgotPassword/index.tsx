import React, { useState, ChangeEvent } from "react";
import axios from "axios";
import { API } from "../../../api"; // import your central API file

interface ForgotPasswordProps {
  onBack?: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack }) => {
  const [email, setEmail] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [message, setMessage] = useState<string>("");
  const [messageColor, setMessageColor] = useState<"red" | "green" | "">("");

  const [emailVerified, setEmailVerified] = useState<boolean>(false);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpVerified, setOtpVerified] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const validatePassword = (password: string): boolean => {
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleVerifyEmail = async () => {
    setLoading(true);
    try {
      const response = await axios.post<{ message: string }>(
        API.verifyEmail(),
        { email }
      );
      setMessage(response.data.message);
      setMessageColor("green");
      setEmailVerified(true);
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Invalid email or user not found");
      setMessageColor("red");
    }
    setLoading(false);
  };

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post<{ message: string }>(
        API.sendOtp(),
        { email }
      );
      setMessage(response.data.message);
      setMessageColor("green");
      setOtpSent(true);
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Failed to send OTP.");
      setMessageColor("red");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post<{ message: string }>(
        API.verifyOtp(),
        { email, otp }
      );
      setMessage(response.data.message);
      setMessageColor("green");
      setOtpVerified(true);
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Invalid OTP");
      setMessageColor("red");
    }
    setLoading(false);
  };

  const handleUpdatePassword = async () => {
    if (!validatePassword(newPassword)) {
      setMessage(
        "Password must be at least 8 characters long, include at least one number, and one special character."
      );
      setMessageColor("red");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match!");
      setMessageColor("red");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post<{ message: string }>(
        API.updatePassword(),
        { email, newPassword }
      );
      setMessage(response.data.message);
      setMessageColor("green");
      if (onBack) onBack(); // go back to login after reset
    } catch (error: any) {
      setMessage(error.response?.data?.error || "An error occurred");
      setMessageColor("red");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Forgot Password
        </h2>

        {/* Step 1: Verify Email */}
        {!emailVerified && (
          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              required
              className="mb-2 w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            />
            <button
              onClick={handleVerifyEmail}
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Verifying Email..." : "Verify Email"}
            </button>
          </div>
        )}

        {/* Step 2: Send OTP */}
        {emailVerified && !otpSent && (
          <div className="mb-4">
            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </div>
        )}

        {/* Step 3: Verify OTP */}
        {otpSent && !otpVerified && (
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setOtp(e.target.value)
              }
              required
              className="mb-2 w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
            />
            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full rounded-lg bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700 disabled:opacity-50"
            >
              {loading ? "Verifying OTP..." : "Verify OTP"}
            </button>
          </div>
        )}

        {/* Step 4: Update Password */}
        {otpVerified && (
          <>
            <div className="mb-4">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setNewPassword(e.target.value)
                }
                required
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setConfirmPassword(e.target.value)
                }
                required
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>
            <button
              onClick={handleUpdatePassword}
              disabled={loading}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Updating Password..." : "Update Password"}
            </button>
          </>
        )}

        {/* Error / Success Message */}
        {message && (
          <p
            className={`mt-4 text-center text-sm font-medium ${
              messageColor === "green" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Back to Login */}
        <p className="mt-6 text-center text-sm">
          <span
            className="cursor-pointer text-blue-600 hover:underline"
            onClick={onBack}
          >
            ← Back to Login
          </span>
        </p>
      </section>
    </div>
  );
};

export default ForgotPassword;
