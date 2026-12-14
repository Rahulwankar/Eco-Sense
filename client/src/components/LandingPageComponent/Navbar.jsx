
import React from "react";
import { Link } from "react-router-dom";
import { Bolt, ArrowRight, Moon, Sun } from "lucide-react";

const Navbar = ({ darkMode, toggleTheme }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/75 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-950/75">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
            <Bolt size={21} fill="currentColor" />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            EcoSense<span className="text-emerald-600">.ai</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">

          <a
            href="#platform"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            Platform
          </a>

          <a
            href="#benefits"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            Why EcoSense
          </a>

          <a
            href="#impact"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            Our approach
          </a>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:border-emerald-500 dark:hover:bg-slate-700"
          >
            {darkMode ? (
              <Sun
                size={19}
                className="transition-transform duration-500 group-hover:rotate-45"
              />
            ) : (
              <Moon
                size={19}
                className="transition-transform duration-500 group-hover:-rotate-12"
              />
            )}
          </button>

          {/* Sign In */}
          <Link
            to="/login"
            className="hidden rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 transition hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400 sm:inline-flex"
          >
            Sign in
          </Link>

          {/* Get Started */}
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/15 transition hover:-translate-y-0.5 hover:bg-emerald-800"
          >
            Get started
            <ArrowRight size={15} />
          </Link>

        </div>

      </nav>
    </header>
  );
};

export default Navbar;
