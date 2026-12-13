
import React from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    ShieldAlert,
    LockKeyhole,
    ArrowLeft,
    Home,
    ShieldCheck,
    AlertTriangle
} from "lucide-react";

const Unauthorized = () => {

    const navigate = useNavigate();

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10">

            {/* Background Effects */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 animate-pulse rounded-full bg-emerald-200/40 blur-3xl"></div>

            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 animate-pulse rounded-full bg-teal-200/40 blur-3xl"></div>

            {/* Floating Background Icons */}
            <div className="pointer-events-none absolute left-[12%] top-[20%] animate-bounce text-emerald-200">
                <LockKeyhole size={35} />
            </div>

            <div className="pointer-events-none absolute right-[15%] top-[25%] animate-pulse text-emerald-300">
                <ShieldCheck size={40} />
            </div>

            <div className="pointer-events-none absolute bottom-[18%] left-[20%] animate-pulse text-teal-200">
                <AlertTriangle size={30} />
            </div>

            {/* Main Card */}
            <div className="relative w-full max-w-xl animate-[fadeIn_0.8s_ease-out] rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-xl shadow-slate-200/60 sm:p-12">

                {/* Security Icon */}
                <div className="relative mx-auto mb-7 flex h-32 w-32 items-center justify-center">

                    <div className="absolute inset-0 animate-ping rounded-full bg-red-100/60 [animation-duration:3s]"></div>

                    <div className="absolute inset-2 rounded-full border border-red-200"></div>

                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg shadow-red-200">
                        <ShieldAlert size={48} strokeWidth={1.7} />
                    </div>

                    {/* Lock Icon */}
                    <div className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-emerald-600 text-white shadow-md">
                        <LockKeyhole size={19} />
                    </div>

                </div>

                {/* Error Code */}
                <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-red-500">
                    Error 403
                </p>

                {/* Heading */}
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Access Denied!
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                    Oops! You don't have permission to access this page.
                    This area is restricted to authorized users only.
                </p>

                {/* Information Box */}
                <div className="mt-7 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-left">

                    <AlertTriangle
                        size={21}
                        className="mt-0.5 shrink-0 text-amber-600"
                    />

                    <div>
                        <p className="text-sm font-bold text-amber-800">
                            Restricted Area
                        </p>

                        <p className="mt-1 text-xs leading-5 text-amber-700">
                            Please contact your administrator if you believe you should have access to this resource.
                        </p>
                    </div>

                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                    <button
                        onClick={() => navigate(-1)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>

                    <Link
                        to="/"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-200 transition hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-lg"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>

                </div>

                {/* Footer */}
                <div className="mt-9 border-t border-slate-100 pt-5">

                    <div className="flex items-center justify-center gap-2">
                        <ShieldCheck size={17} className="text-emerald-600" />

                        <span className="text-sm font-extrabold tracking-wide text-slate-700">
                            ECO<span className="text-emerald-600">-</span>SENSE
                        </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                        Smart Room Automation & Maintenance Management
                    </p>

                </div>

            </div>

            {/* Custom Animation */}
            <style>
                {`
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(25px) scale(0.97);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                    }
                `}
            </style>

        </div>
    );
};

export default Unauthorized;
