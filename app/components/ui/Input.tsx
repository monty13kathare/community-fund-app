"use client";

import { useState } from "react";

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  name?: string;
};

export default function Input({
  label,
  value,
  onChange,
  error,
  type = "text",
  name,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="w-full">
      {/* Label */}
      <label className="block text-sm font-medium mb-1">
        {label}
      </label>

      {/* Input Wrapper */}
      <div className="relative">
        <input
          type={isPassword && showPassword ? "text" : type}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          className={`w-full border rounded-xl p-3 pr-10 outline-none transition
            ${error ? "border-red-500" : "border-gray-300"}
            focus:ring-2 focus:ring-black`}
        />

        {/* Password Toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
}