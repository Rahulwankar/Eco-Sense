import React, { useState, useContext } from 'react';
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext.jsx";
import { SendOtp } from '../../services/authService.js';
import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx"

const Signup = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);          // Loading animation state
  const { setUserDetail } = useContext(UserContext);      // Access setEmailInput from context
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);                                     // Start Loading animation

    try {
      const cleanEmail = email.trim().toLowerCase();      // remove extra spaces of the email

      await SendOtp({ email: cleanEmail });               

      sessionStorage.setItem("Email", cleanEmail);        // Store email in session storage
      sessionStorage.setItem("otpSent", "true");          // Save email and OTP Status in Session storage to handle notification after page refresh/navigation

      setUserDetail({ UserEmail: cleanEmail });

      navigate("/verification");                           // Redirect to OTP verification page
    } catch (error) {
      if (error.response?.status === 409) {
        toast.error("Email already exists. Please login.");
      } else if (error.response?.status === 400) {
        toast.error("Invalid email address.");
      } else {
        toast.error("Something went wrong. Try again later.");
      }
    } finally {
      setLoading(false);                                    // Stop loading animation
    }
  };

  return (
    <>
      {/* Loading animation */}
      <Loading loading={loading} />

      <NotificationToaster/>

      {/* Right Side Auth Page Layout */}
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Create Account
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your email address to get started.
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={submitHandler} className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button text="Send OTP" type="submit" disabled={loading}/>
        </form>

        {/* Link to Login Page */}
        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-emerald-600"
          >
            Login
          </Link>
        </p>
      </div>
    </>
  );
};

export default Signup;
