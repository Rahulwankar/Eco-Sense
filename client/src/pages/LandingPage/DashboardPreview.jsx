
import React from "react";
import {
  Bolt,
  Check,
  SlidersHorizontal,
  Leaf,
} from "lucide-react";

const bars = [40, 62, 48, 76, 58, 88, 65, 50, 78, 60, 94, 70];

const DashboardPreview = ({ darkMode }) => {
  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">

      <div className="absolute -right-10 -top-8 h-40 w-40 rounded-full bg-lime-100/70 blur-2xl dark:bg-lime-900/20" />
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-emerald-100/80 blur-2xl dark:bg-emerald-900/30" />

      <div className="relative rounded-[28px] border border-slate-200/80 bg-white p-3 shadow-[0_35px_90px_-38px_rgba(15,118,77,0.35)] transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 sm:p-5">

        <div className="overflow-hidden rounded-[20px] bg-slate-50 dark:bg-slate-950">

          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <Bolt size={18} />
              </span>

              <div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Campus overview
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                  North Campus · Today
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              LIVE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3">

            {[
              {
                title: "Rooms monitored",
                value: "24",
                suffix: "rooms",
                description: "Across 3 campus blocks",
              },
              {
                title: "Active now",
                value: "08",
                suffix: "rooms",
                description: "Occupancy-aware status",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {item.title}
                </p>
                <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {item.value}
                  <span className="ml-1 text-sm font-semibold text-slate-400">
                    {item.suffix}
                  </span>
                </p>
                <p className="mt-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {item.description}
                </p>
              </div>
            ))}

            <div className="col-span-2 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:col-span-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                System status
              </p>

              <div className="mt-2 flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                  <Check size={15} strokeWidth={3} />
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  All systems go
                </span>
              </div>

              <p className="mt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                Gateway connected
              </p>
            </div>
          </div>

          <div className="mx-4 mb-4 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">

            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-extrabold text-slate-800 dark:text-white">
                  Energy activity
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Usage overview throughout the day
                </p>
              </div>

              <button
                className="rounded-lg border border-slate-200 p-2 text-slate-400 dark:border-slate-700"
                aria-label="Chart options"
              >
                <SlidersHorizontal size={14} />
              </button>
            </div>

            <div className="mt-5 flex h-28 items-end gap-2 border-b border-slate-100 px-1 dark:border-slate-800">
              {bars.map((height, index) => (
                <div key={index} className="flex h-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-md ${
                      index === 10
                        ? "bg-emerald-600"
                        : "bg-emerald-100 dark:bg-emerald-900"
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 flex justify-between text-[9px] font-medium text-slate-400">
              <span>8 AM</span>
              <span>10 AM</span>
              <span>12 PM</span>
              <span>2 PM</span>
              <span>4 PM</span>
              <span>6 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-5 top-1/2 hidden -translate-y-1/2 items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:flex">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime-50 text-lime-700 dark:bg-lime-950 dark:text-lime-400">
          <Leaf size={18} />
        </span>

        <span>
          <b className="block text-xs text-slate-800 dark:text-white">
            Smarter by design
          </b>
          <small className="text-[10px] text-slate-400">
            Built around your campus
          </small>
        </span>
      </div>

    </div>
  );
};

export default DashboardPreview;
