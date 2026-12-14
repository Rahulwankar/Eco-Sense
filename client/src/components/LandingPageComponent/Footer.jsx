
import React from "react";
import { Link } from "react-router-dom";
import { Bolt } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">

        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold text-slate-800 dark:text-white"
        >
          <Bolt size={16} className="text-emerald-600" />
          EcoSense.ai
        </Link>

        <p>Smart campus energy automation, made clear.</p>

        <p>© {new Date().getFullYear()} EcoSense</p>

      </div>
    </footer>
  );
};

export default Footer;
