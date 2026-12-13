import React from 'react'

const Input = ({ type = "text", placeholder, value, onChange, required=false, ...props}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition
        ${props.readOnly
          ? "bg-slate-100 text-slate-500 border-slate-200"
          : "bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        }`}
      {...props}
    />
  );
};

export default Input;

