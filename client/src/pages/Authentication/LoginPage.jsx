
import React, { useState, useContext } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { LoginUser } from "../../services/authService.js";
import NotificationToaster from "../../components/UI/NotificationToaster.jsx"
import { UserContext } from "../../context/UserContext.jsx";
import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import Loading from "../../components/UI/Loading.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { setUserDetail } = useContext(UserContext);


  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      const response = await LoginUser({
        email: cleanEmail,
        password: password,
      });

      // Store JWT token
      localStorage.setItem("access_token", response.access_token);

      const data = response?.data ?? response;

      if (!data?.access_token || !data?.user) {
        throw new Error("Invalid login response from server.");
      }

      const userData = {
        UserEmail: data.user.UserEmail || data.user.email,
        UserName: data.user.UserName || data.user.name,
        UserRole: (data.user.UserRole || data.user.role ||"")
      };

      if (!userData.UserRole) {
        throw new Error("User role is missing from login response.");
      }

      // Save user details
      setUserDetail(userData);

      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect to server. Please try again.");
      } else if (error.response.status === 401) {
        toast.error("Invalid email or password.");
      } else {
        toast.error("Login failed. Please try again later.");
      }
      console.error("Login error:", error.response?.data || error);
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
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your email and password to login.
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="text"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-emerald-600"
            >
              Forgot Password?
            </Link>
          </div>

          <Button text="Login" type="submit" disabled={loading} />
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-emerald-600"
          >
            Create Account
          </Link>
        </p>
      </div>
    </>
  );
};

export default Login;
