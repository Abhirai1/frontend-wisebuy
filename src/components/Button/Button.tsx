import React from "react";
import colors from "../../theme/colors";

type ButtonProps = {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger";
  className?: string;
};

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) => {
  const colorMap = {
    primary: colors.secondary,
    secondary: colors.primary,
    danger: colors.danger,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-semibold text-white hover:opacity-90 transition duration-200 ${className}`}
      style={{ backgroundColor: colorMap[variant] }}
    >
      {label}
    </button>
  );
};

export default Button;
