import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext.jsx";
import { SendOtp, VerifyOtp } from "../../services/authService.js";
import toast from "react-hot-toast";
import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx"

const VerificationPage = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const { SignUpUser } = useContext(UserContext);
  const navigate = useNavigate();

  const UserEmail = sessionStorage.getItem("Email")       // Get Email in session storage
  const emailValue = SignUpUser?.UserEmail || UserEmail;

  useEffect(() => {
    const otpSent = sessionStorage.getItem("otpSent");    // Read stored OTP status to control notification display

    if (otpSent) {
      toast.success("OTP sent successfully!");
      sessionStorage.removeItem("otpSent");              // Remove Stored OTP Status (True or False value only Present in Storage)
    }
  }, []);

  useEffect(() => {                                     // Protect route: redirect to signup if email is not available            
    if (!emailValue) {
      navigate("/signup", { replace: true });
    }
  }, [emailValue, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const cleanOtp = otp.trim()                       // Remove Extra Spaces 

    if (cleanOtp.length !== 6) {                      // Check length Of OTP
      toast.error("OTP must be 6 digits");
      return;
    }

    setLoading(true);                                // Start loading animation

    try {
      const response = await VerifyOtp({
        email: emailValue,                            // Used User Email Through the Context
        otp: cleanOtp
      });

      sessionStorage.setItem("otpVerified", "true");    // Save email and OTP status to handle notification after page refresh/navigation
      navigate("/createaccount");                       // Redirect to create account page
    } catch (error) {
      if (error.response?.status === 400) {             // Check if backend returns 401 for incorrect OTP
        toast.error("Incorrect OTP. Please try again.");
      } else if(error.response?.status === 401){        // Check if OTP is expired or not
        toast.error("OTP Expired. Plase verify Email Again")
      }else {
        toast.error("Something went wrong. Try again later.");
      }
    } finally {
      setLoading(false);             // Stop loading animation
    }

  };

  return (
    <>
      {/* Loading animation */}
      <Loading loading={loading} />

      <NotificationToaster/>

      {/* Right Side Auth Page Layout */}
      <div className="w-full max-w-md">

      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Verify Your Email
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          We have sent a verification code to your email address.
          Please enter the OTP below to continue.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={submitHandler} className="space-y-4">
        <Input
          type="text"
          value={emailValue}
          readOnly
        />

        <Input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <Button text="Verify OTP" type="submit" disabled={loading}/>

      </form>

      {/* Resend OTP */}
      <p className="mt-6 text-center text-sm text-slate-500">
        Didn't receive the code?{" "}
        <span className="font-semibold text-emerald-600 cursor-pointer">
          Resend OTP
        </span>
      </p>

      </div>
    </>
  );
};

export default VerificationPage;
