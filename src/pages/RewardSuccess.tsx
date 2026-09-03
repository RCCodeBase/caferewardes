import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import ProgressBar from "../components/ProgressBar";

export interface RewardSuccessState {
  win: boolean;
  amount: number | null;
  label: string;
}

const RewardSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const reward = location.state as RewardSuccessState | null;

  useEffect(() => {
    if (!reward) {
      navigate("/spinner", { replace: true });
      return;
    }

    if (!reward.win) return;

    const end = Date.now() + 2500;
    const colors = ["#6B38D4", "#FD56A7", "#F2C94C", "#27AE60", "#2F80ED"];

    function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    }

    frame();
  }, [navigate, reward]);

  if (!reward) return null;

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="p-6">
        <ProgressBar label="Reward" percentage={100} />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        {reward.win ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#7B7486]">
              Congratulations
            </p>
            <h1 className="text-4xl font-extrabold bg-linear-to-r from-[#6B38D4] to-[#FD56A7] bg-clip-text text-transparent">
              You won ₹{reward.amount} cashback!
            </h1>
            <p className="text-gray-600 max-w-xs">
              Your reward has been unlocked. Show this screen to claim your
              cashback.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#7B7486]">
              Almost there
            </p>
            <h1 className="text-4xl font-extrabold text-[#191C1E]">
              Better luck next time
            </h1>
            <p className="text-gray-600 max-w-xs">
              Thanks for completing the tasks. Come back for another chance
              another day.
            </p>
          </>
        )}
      </div>

      <div className="flex justify-center p-6">
        <button
          type="button"
          onClick={() => navigate("/", { replace: true })}
          className="flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition bg-linear-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90 hover:cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default RewardSuccess;
