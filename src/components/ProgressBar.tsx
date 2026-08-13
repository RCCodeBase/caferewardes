import React from "react";

interface ProgressBarProps {
  label: string;
  percentage: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, percentage }) => {
  return (
    <div className="w-full p-4  rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-700 uppercase">{label}</span>
        <span className="font-semibold text-[#6B38D4]">{percentage}%</span>
      </div>

      <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#6B38D4] to-[#FD56A7] rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
