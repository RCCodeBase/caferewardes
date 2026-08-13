import { useState, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";

const CodeVerification = () => {
  const [code, setCode] = useState(Array(6).fill(""));
  const [isComplete, setIsComplete] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setIsComplete(newCode.every((digit) => digit !== ""));

    // Move to next input automatically
    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Top Section */}
      <div className="p-6">
        <ProgressBar label="Details" percentage={25} />
        <div className="pl-5 items-center flex flex-col justify-center mt-6">
          <h1 className="text-3xl font-bold">Enter Code</h1>
          <p className="text-gray-600 mt-2">Code sent to your email ID</p>

          {/* Code Input Boxes */}
          <div className="flex gap-3 mt-6">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                placeholder="-"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-[#6B38D4] focus:outline-none bg-white"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center">
        <div className="flex justify-center p-6 items-center">
          <button
            disabled={!isComplete}
            className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition hover:cursor-pointer ${
              isComplete
                ? "bg-gradient-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Verify
            <FaArrowRight />
          </button>
        </div>
        <p>Didn't receive a code ?</p>
        <p>Resend the code</p>
      </div>
    </div>
  );
};

export default CodeVerification;
