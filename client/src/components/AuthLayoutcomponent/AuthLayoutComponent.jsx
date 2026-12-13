import { Bolt, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const AuthLayoutComponent = () => {
  return (
    <div className="hidden flex-col justify-between bg-linear-to-br from-emerald-800 via-emerald-700 to-teal-600 p-12 text-white lg:flex">

      <Link to="/" className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
          <Bolt />
        </span>

        <span className="text-xl font-extrabold">
          EcoSense
        </span>
      </Link>

      <div className="max-w-lg">
        <Leaf size={42} className="mb-6 text-emerald-200" />

        <h1 className="text-4xl font-extrabold leading-tight">
          A smarter campus starts with smarter energy.
        </h1>

        <p className="mt-5 text-emerald-100">
          Monitor classrooms, automate energy usage and make your campus more
          efficient.
        </p>
      </div>

      <p className="text-xs text-emerald-100">
        Smart Campus Energy Automation
      </p>

    </div>
  );
};

export default AuthLayoutComponent;
