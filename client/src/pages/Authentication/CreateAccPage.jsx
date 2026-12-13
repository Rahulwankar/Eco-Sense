import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext.jsx";
import { CreateAccount } from "../../services/authService.js";
import toast from "react-hot-toast";
import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx";

const CreateAccountPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { SignUpUser, setUserDetail } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [emailValue] = useState(() => SignUpUser?.UserEmail || sessionStorage.getItem("Email") || ""
);

  useEffect(() => {
    const verified = sessionStorage.getItem("otpVerified");

    if (verified) {
      toast.success("OTP verified successfully!");
      sessionStorage.removeItem("otpVerified");
    }
  }, []);

  useEffect(() => {
    if (!emailValue) {
      navigate("/signup", { replace: true });
    }
  }, [emailValue, navigate]);


const submitHandler = async (e) => {
  e.preventDefault();

  const cleanName = name.trim();
  const cleanPassword = password.trim();

  if (!cleanName) {
    toast.error("Please enter your name.");
    return;
  }

  if (cleanPassword.length < 8) {
    toast.error("Password must contain at least 8 characters.");
    return;
  }

  if (cleanPassword !== confirmPassword) {
    toast.error("Passwords do not match.");
    return;
  }

  setLoading(true);

  try {
    const response = await CreateAccount({
      email: emailValue,
      name: cleanName,
      password: cleanPassword,
      role: role,
    });

    const data = response?.data ?? response;

    // Validate backend response
    if (!data?.access_token || !data?.user) {
      throw new Error("Invalid account creation response.");
    }

    // Get user details from backend
    const userData = {
      UserEmail: data.user.UserEmail || data.user.email || emailValue,
      UserName: data.user.UserName || data.user.name || cleanName,
      UserRole: (
        data.user.UserRole || data.user.role || role
      ).toLowerCase(),
    };

    // Save authentication token
    localStorage.setItem("access_token", data.access_token);

    // Update UserContext and localStorage
    setUserDetail(userData);

    // Clear signup session
    sessionStorage.removeItem("Email");
    sessionStorage.removeItem("otpVerified");

    toast.success("Account created successfully!");

    // Navigate according to user role
    navigate("/dashboard", { replace: true });
    } catch (error) {
      const status = error.response?.status;

      if (status === 409) {
        toast.error("Email already registered. Please login.");
      } else if (status === 400) {
        toast.error(
          error.response?.data?.detail || "Please verify your email first.",
        );
      } else if (!error.response) {
        toast.error("Unable to connect to server. Please try again.");
      } else {
        toast.error("Account creation or login failed. Please try again.");
      }

      console.error("Create account error:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Loading loading={loading} />
      <NotificationToaster />

      <div className="w-full max-w-md">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Create Your Account
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Fill in your details to complete your registration.
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-4">
          <Input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input type="text" value={emailValue} readOnly />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
          >
            <option value="user">User</option>
            <option value="technician">Technician</option>
            <option value="admin">Admin</option>
          </select>

          <Input
            type="text"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Input
            type="text"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <Button text="Create Account" type="submit" disabled={loading} />
        </form>
      </div>
    </>
  );
};

export default CreateAccountPage;
