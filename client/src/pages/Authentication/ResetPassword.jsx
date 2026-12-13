import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { ResetPassword as UpdatePassword } from "../../services/authService.js";

import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx"

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("Invalid or missing reset link.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await UpdatePassword({
        token: token,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      toast.success(response.message || "Password reset successfully!");
      setPasswordUpdated(true);
    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect to server. Please try again.");
      } else if (error.response.status === 400) {
        toast.error(
          "Reset link is invalid or expired. Please request a new one.",
        );
      } else {
        toast.error("Password reset failed. Please try again later.");
      }
      console.error("Reset password error:", error.response?.data || error);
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
            Reset Password
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Create a new password for your account.
          </p>
        </div>

        {!token ? (
          <div>
            <p className="text-sm text-red-500">
              Invalid or missing password reset link.
            </p>

            <Link
              to="/forgot-password"
              className="mt-4 inline-block font-semibold text-emerald-600"
            >
              Request a new reset link
            </Link>
          </div>
        ) : passwordUpdated ? (
          <div>
            <p className="text-sm text-emerald-600">
              Your password has been updated successfully.
            </p>

            <Button
              text="Go to Login"
              type="button"
              onClick={() => navigate("/login")}
            />
          </div>
        ) : (
          <form onSubmit={submitHandler} className="space-y-4">
            <Input
              type="text"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

            <Input
              type="text"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <Button text="Update Password" type="submit" disabled={loading} />
          </form>
        )}
      </div>
    </>
  );
};

export default ResetPassword;
