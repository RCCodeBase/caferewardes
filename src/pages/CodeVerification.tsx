import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";

import { setAccessToken, setScreenshotsVerified } from "../lib/session";

const API_URL = import.meta.env.VITE_API_URL;

interface CodeLocationState {
  email?: string;
}

interface VerifyOtpResponse {
  accessToken: string;
  expiresAt: string;
  tokenType: string;
}

const CodeVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as CodeLocationState | null)?.email ?? "";

  const [code, setCode] = useState(Array(6).fill(""));
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) navigate("/verificationdetails", { replace: true });
  }, [email, navigate]);

  function handleChange(value: string, index: number) {
    if (!/^\d*$/.test(value) || value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setIsComplete(newCode.every((digit) => digit !== ""));
    setError(null);

    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;

    const newCode = Array(6).fill("");
    pasted.split("").forEach((digit, i) => {
      newCode[i] = digit;
    });
    setCode(newCode);
    setIsComplete(newCode.every((digit) => digit !== ""));
    setError(null);

    const focusIndex = Math.min(pasted.length, 5);
    inputRefs.current[focusIndex]?.focus();
  }

  async function handleVerify() {
    const otp = code.join("");
    if (otp.length !== 6 || !email) return;

    setIsSubmitting(true);
    setError(null);
    setInfo(null);

    try {
      const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string | string[];
        } | null;
        const message = data?.message;
        throw new Error(
          Array.isArray(message)
            ? message.join(", ")
            : message || "Invalid OTP. Please try again.",
        );
      }

      const data = (await response.json()) as VerifyOtpResponse;
      setAccessToken(data.accessToken);
      setScreenshotsVerified(false);
      navigate("/tasks");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResend() {
    if (!email || isResending) return;

    setIsResending(true);
    setError(null);
    setInfo(null);

    try {
      const response = await fetch(`${API_URL}/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string | string[];
        } | null;
        const message = data?.message;
        throw new Error(
          Array.isArray(message)
            ? message.join(", ")
            : message || "Failed to resend code.",
        );
      }

      setCode(Array(6).fill(""));
      setIsComplete(false);
      setInfo("A new code has been sent to your email.");
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsResending(false);
    }
  }

  if (!email) return null;

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="p-6">
        <ProgressBar label="Details" percentage={25} />
        <div className="pl-5 items-center flex flex-col justify-center mt-6">
          <h1 className="text-3xl font-bold">Enter Code</h1>
          <p className="text-gray-600 mt-2">Code sent to {email}</p>

          <div className="flex gap-3 mt-6">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                placeholder="-"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                disabled={isSubmitting}
                className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-[#6B38D4] focus:outline-none bg-white disabled:opacity-60"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        {error && <p className="text-red-500 text-sm px-6">{error}</p>}
        {info && <p className="text-green-600 text-sm px-6">{info}</p>}
        <div className="flex justify-center p-6 items-center">
          <button
            type="button"
            onClick={handleVerify}
            disabled={!isComplete || isSubmitting}
            className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition hover:cursor-pointer ${
              isComplete && !isSubmitting
                ? "bg-linear-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {isSubmitting ? "Verifying..." : "Verify"}
            <FaArrowRight />
          </button>
        </div>
        <p>Didn't receive a code?</p>
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending || isSubmitting}
          className="text-[#6B38D4] font-semibold mt-1 hover:underline disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isResending ? "Resending..." : "Resend the code"}
        </button>
      </div>
    </div>
  );
};

export default CodeVerification;
