import React from "react";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  placeholder,
}) => {
  return (
    <div className="flex flex-col w-full space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder || label}
        className="w-full px-4 py-3 bg-gray-100 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6B38D4] transition"
      />
    </div>
  );
};

export default InputField;
