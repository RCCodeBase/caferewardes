import { useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import SpinWheel, { type SpinWheelHandle } from "../components/Spinwheel";

const Spinner = () => {
  const wheelRef = useRef<SpinWheelHandle>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const isDisabled = isSpinning || hasResult;

  return (
    <div className="flex flex-col h-full ">
      <div className="p-6">
        <ProgressBar label="Verify" percentage={75} />
      </div>
      <div className="flex justify-center p-6">
        <SpinWheel
          ref={wheelRef}
          onSpinStart={() => setIsSpinning(true)}
          onSpinEnd={() => {
            setIsSpinning(false);
            setHasResult(true);
          }}
        />
      </div>
      <div className="flex justify-center p-6">
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => wheelRef.current?.spin()}
          className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-linear-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90 hover:cursor-pointer"
          }`}
        >
          Spin now <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Spinner;
