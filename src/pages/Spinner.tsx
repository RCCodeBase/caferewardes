import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import SpinWheel, {
  type Segment,
  type SpinWheelHandle,
} from "../components/Spinwheel";
import { getAccessToken } from "../lib/session";

const API_URL = import.meta.env.VITE_API_URL;

const Spinner = () => {
  const navigate = useNavigate();
  const wheelRef = useRef<SpinWheelHandle>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpinned, setHasSpinned] = useState(false);
  const [spinComplete, setSpinComplete] = useState(false);
  const [spinResult, setSpinResult] = useState<Segment | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSpinStatus() {
      const accessToken = getAccessToken();
      if (!accessToken) {
        if (!cancelled) {
          setError("Please verify your email first.");
          setIsLoadingStatus(false);
        }
        return;
      }

      try {
        const response = await fetch(`${API_URL}/users/spin`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!response.ok) {
          throw new Error("Failed to load spin status.");
        }

        const data = (await response.json()) as { spinned: boolean };
        if (!cancelled) {
          setHasSpinned(data.spinned);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      } finally {
        if (!cancelled) setIsLoadingStatus(false);
      }
    }

    void loadSpinStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSpin() {
    if (isSpinning || hasSpinned || isLoadingStatus || spinComplete) return;

    const accessToken = getAccessToken();
    if (!accessToken) {
      setError("Please verify your email first.");
      return;
    }

    setIsSpinning(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/users/spin`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string | string[];
        } | null;
        const message = data?.message;
        throw new Error(
          Array.isArray(message)
            ? message.join(", ")
            : message || "Unable to spin. Please try again.",
        );
      }

      setHasSpinned(true);
      wheelRef.current?.spin();
    } catch (err) {
      setIsSpinning(false);
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      if (/already spun/i.test(message)) setHasSpinned(true);
      setError(message);
    }
  }

  const canSpin = !isLoadingStatus && !isSpinning && !hasSpinned && !spinComplete;

  return (
    <div className="flex flex-col h-full ">
      <div className="p-6">
        <ProgressBar label="Spin" percentage={75} />
      </div>
      <div className="flex justify-center p-6">
        <SpinWheel
          ref={wheelRef}
          onSpinStart={() => setIsSpinning(true)}
          onSpinEnd={(result) => {
            setIsSpinning(false);
            setSpinResult(result);
            setSpinComplete(true);
          }}
        />
      </div>
      <div className="flex flex-col items-center gap-3 p-6">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        {hasSpinned && !isSpinning && !spinComplete && !error && (
          <p className="text-gray-600 text-sm text-center">
            You have already used your spin.
          </p>
        )}

        {spinComplete && spinResult ? (
          <button
            type="button"
            onClick={() =>
              navigate("/reward-success", {
                state: {
                  win: spinResult.win,
                  amount: spinResult.amount ?? null,
                  label: spinResult.label,
                },
              })
            }
            className="flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition bg-linear-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90 hover:cursor-pointer"
          >
            Congratulations <FaArrowRight />
          </button>
        ) : (
          <button
            type="button"
            disabled={!canSpin}
            onClick={handleSpin}
            className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition ${
              canSpin
                ? "bg-linear-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90 hover:cursor-pointer"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {isLoadingStatus
              ? "Loading..."
              : isSpinning
                ? "Spinning..."
                : hasSpinned
                  ? "Already spun"
                  : "Spin now"}{" "}
            <FaArrowRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default Spinner;
