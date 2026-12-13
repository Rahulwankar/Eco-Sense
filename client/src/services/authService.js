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

