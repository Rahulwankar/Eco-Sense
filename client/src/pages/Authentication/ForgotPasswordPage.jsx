import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { ForgotPassword as SendResetLink } from "../../services/authService.js";

import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx"

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      const response = await SendResetLink({
        email: cleanEmail,
      });

      toast.success(response.message || "Password reset link sent.");
      setEmailSent(true);
    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect to server. Please try again.");
      } else {
        toast.error("Unable to send reset link. Please try again later.");
      }

      console.error("Forgot password error:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Loading loading={loading} />

      <NotificationToaster/>

      <div className="w-full max-w-md">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Forgot Password?
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your registered email address. We'll send you a password reset
            link.
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailSent(false);
            }}
            required
          />

          <Button text="Send Reset Link" type="submit" disabled={loading} />
        </form>

        {emailSent && (
          <p className="mt-4 text-center text-sm text-slate-500">
            If this email is registered, a password reset link will be sent.
            Please check your inbox.
          </p>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          Remember your password?{" "}
          <Link to="/login" className="font-semibold text-emerald-600">
            Login
          </Link>
        </p>
      </div>
    </>
  );
};

export default ForgotPassword;
