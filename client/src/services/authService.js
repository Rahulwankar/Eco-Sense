import AxiosInstance from "../api/axiosInstance.js";

// Send OTP
export const SendOtp = async (data) => {
  const response = await AxiosInstance.post("/auth/send-otp", data);
  return response.data;
};

// Verify OTP
export const VerifyOtp = async (data) => {
  const response = await AxiosInstance.post("/auth/verify-otp", data);
  return response.data;
};

// Create Account
export const CreateAccount = async (data) => {
  const response = await AxiosInstance.post("/auth/create-account", data);
  return response.data;
};

// Login
export const LoginUser = async (data) => {
  const response = await AxiosInstance.post("/auth/login", data);
  return response.data;
};

// Forgot Password
export const ForgotPassword = async (data) => {
  const response = await AxiosInstance.post("/auth/forgot-password", data);
  return response.data;
};

// Reset Password
export const ResetPassword = async (data) => {
  const response = await AxiosInstance.post("/auth/reset-password", data);
  return response.data;
};

