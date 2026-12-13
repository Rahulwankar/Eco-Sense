import React from "react";
import { Outlet } from "react-router-dom";
import AuthLayoutComponent from "../../components/AuthLayoutcomponent/AuthLayoutComponent";

const AuthenticationLayout = () => {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Side */}
      <AuthLayoutComponent />

      {/* Right Side */}
      <div className="flex items-center justify-center bg-slate-50 px-5 py-10">
        <Outlet />
      </div>

    </div>
  );
};

export default AuthenticationLayout;