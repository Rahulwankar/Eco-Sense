import React from 'react'

const Button = ({ text, color = "emerald", onClick, disabled = false}) => {

  const colors = {
    emerald: "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500",
    blue: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    red: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${colors[color]} text-white w-full h-full rounded-xl px-3.5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-1`}
    >
      {text}
    </button>
  );
};

export default Button;
