// src/api.ts
const BASE_URL = "https://pet-dog-backend.vercel.app";

export const API = {

  getProfile: (id: string | number) => `${BASE_URL}/api/profile/save/${id}`,
  updateProfile: () => `${BASE_URL}/api/profile/update`,
  saveProfile: () => `${BASE_URL}/api/profile/save`,

  // Auth
  login: () => `${BASE_URL}/api/login`,
  signup: () => `${BASE_URL}/api/signup`,

  // OTP / Forgot Password
  verifyEmail: () => `${BASE_URL}/api/otp/verify-email`,
  sendOtp: () => `${BASE_URL}/api/otp/send-otp`,
  verifyOtp: () => `${BASE_URL}/api/otp/verify-otp`,
  updatePassword: () => `${BASE_URL}/api/otp/update-password`,
};
