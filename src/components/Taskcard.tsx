import React from "react";

interface TaskCardProps {
  icon: React.ReactNode;
  title: string;
  actionText?: string;
  actionUrl?: string;
  verified?: boolean;
  embedded?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({
  icon,
  title,
  actionText,
  actionUrl,
  verified = false,
  embedded = false,
}) => {
  return (
    <div
      className={`flex flex-col justify-around gap-3 ${
        embedded
          ? "p-0"
          : `p-4 rounded-2xl shadow-sm border ${
              verified ? "bg-pink-50 border-pink-100" : "bg-white border-gray-200"
            }`
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>

      {/* Right Section */}
      {actionText && (
        <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => {
            if (!actionUrl) return;
            window.open(actionUrl, "_blank", "noopener,noreferrer");
          }}
          className={`px-4 py-1 rounded-lg font-semibold text-xl border text-[#6B38D4] border-[#6B38D4] hover:bg-[#6B38D4] hover:text-white transition`}
        >
          {actionText}
        </button>
        </div>
      )}
      
    </div>
  );
};

export default TaskCard;
