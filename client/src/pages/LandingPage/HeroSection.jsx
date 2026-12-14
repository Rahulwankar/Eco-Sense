
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown, Check } from "lucide-react";
import DashboardPreview from "./DashboardPreview";

const HeroSection = ({ darkMode }) => {
  return (
    <section
      id="platform"
      className="relative isolate mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 sm:pb-24 lg:grid-cols-[1fr_1.04fr] lg:px-10 lg:pb-32 lg:pt-16"
    >
      <div className="absolute -left-48 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-emerald-50 blur-3xl dark:bg-emerald-950/40" />

      <div className="relative">

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-3.5 py-2 text-xs font-bold text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-slate-900/80 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          SMARTER ENERGY FOR SMARTER CAMPUSES
        </div>

        <h1 className="mt-7 max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.25rem]">
          Every room can make a{" "}
          <span className="text-emerald-600 dark:text-emerald-400">
            difference.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg sm:leading-8">
          Make campus energy easier to understand and manage. EcoSense
          brings classroom activity, energy insights and practical
          automation into one simple platform.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/signup"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
          >
            Explore EcoSense <ArrowRight size={17} />
          </Link>

          <a
            href="#benefits"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-800 dark:hover:bg-slate-800"
          >
            Discover the platform <ArrowDown size={16} />
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
          {[
            "Room-by-room visibility",
            "Occupancy-aware controls",
            "Clear activity logs",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <Check size={15} className="text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
              {item}
            </span>
          ))}
        </div>
      </div>

      <DashboardPreview darkMode={darkMode} />
    </section>
  );
};

export default HeroSection;
