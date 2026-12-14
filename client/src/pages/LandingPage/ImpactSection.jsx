
import React from "react";
import { Link } from "react-router-dom";
import { Wind, SlidersHorizontal, ArrowRight } from "lucide-react";

const ImpactSection = () => {
  return (
    <section
      id="impact"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10 lg:py-24"
    >
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          A practical path forward
        </p>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Small, thoughtful changes add up.
        </h2>

        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
          Start with visibility, set up the rooms that matter most, then build automation around how your campus actually works.
        </p>

        <Link
          to="/signup"
          className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-700 transition hover:gap-3 dark:text-emerald-400"
        >
          Get started with EcoSense <ArrowRight size={17} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">

        <div className="rounded-3xl bg-emerald-800 p-6 text-white sm:p-8">
          <Wind size={25} className="text-emerald-200" />

          <p className="mt-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Room-aware
          </p>

          <p className="mt-2 text-sm leading-6 text-emerald-100">
            See activity by classroom and campus block.
          </p>
        </div>

        <div className="mt-8 rounded-3xl bg-lime-100 p-6 text-slate-900 dark:bg-lime-950 dark:text-white sm:mt-12 sm:p-8">
          <SlidersHorizontal size={25} className="text-emerald-800 dark:text-emerald-400" />

          <p className="mt-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
            In your hands
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Configure controls to suit your campus.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ImpactSection;
