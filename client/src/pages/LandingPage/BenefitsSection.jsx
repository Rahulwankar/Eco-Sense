
import React from "react";
import { BarChart3, Sparkles, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: BarChart3,
    title: "See the whole picture",
    description:
      "Bring classroom activity and energy use together in one clear, real-time view.",
  },
  {
    icon: Sparkles,
    title: "Automate the everyday",
    description:
      "Set occupancy-aware rules that help reduce unnecessary energy use between classes.",
  },
  {
    icon: ShieldCheck,
    title: "Stay in control",
    description:
      "Manage rooms, review changes and keep a useful record of campus activity.",
  },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="border-y border-slate-100 bg-slate-50/80 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            One clearer view of campus energy
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Less guesswork. More informed decisions.
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Useful campus operations start with knowing what is happening in each space.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:hover:shadow-black/30"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${
                  index === 1
                    ? "bg-lime-50 text-lime-700 dark:bg-lime-950 dark:text-lime-400"
                    : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                }`}
              >
                <Icon size={22} />
              </span>

              <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BenefitsSection;
