
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  SearchX,
  ArrowLeft,
  Home,
  Compass,
} from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">

      {/* Background effects */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative w-full max-w-lg text-center">

        {/* Animated icon */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full border border-emerald-400/20" />
          <div className="absolute inset-2 rounded-full border border-emerald-400/30" />

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <SearchX size={42} strokeWidth={1.5} />
          </div>
        </div>

        {/* Error number */}
        <h1 className="text-8xl font-black tracking-tight text-white sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          Oops! The page you're looking for doesn't exist,
          may have been moved, or the URL might be incorrect.
        </p>

        {/* Status */}
        <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-300">
          <Compass size={15} />
          <span>Unknown destination detected</span>
        </div>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-700"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>

          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            <Home size={17} />
            Back to Home
          </Link>

        </div>

        <p className="mt-12 text-xs font-medium tracking-widest text-slate-600">
          ECO-SENSE · SMART ROOM MANAGEMENT
        </p>

      </div>
    </div>
  );
};

export default NotFound;
