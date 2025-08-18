import React from "react";
import { RiLoader3Fill } from "react-icons/ri";

const Button = ({
  children,
  iconStart = null,
  iconEnd = null,
  isLoading = false,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`flex items-center gap-2 px-2 py-1 rounded-md text-white font-medium bg-green-900 hover:bg-emerald-700 hover:shadow-md ring ring-emerald-400 hover:cursor-pointer disabled:cursor-not-allowed transition-all ${className}`}
    >
      {isLoading ? (
        <RiLoader3Fill className="animate-spin w-4 h-4" />
      ) : (
        iconStart && <span className="w-4 h-4">{iconStart}</span>
      )}
      <span>{children}</span>
      {!isLoading && iconEnd && <span className="w-4 h-4">{iconEnd}</span>}
    </button>
  );
};

export default Button;
