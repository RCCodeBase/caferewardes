import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import EmailVerificationForm, {
  type UserFormValues,
} from "../components/EmailVerificationForm";

const API_URL = import.meta.env.VITE_API_URL;

const VerificationDetails = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<UserFormValues>({
    name: "",
    email: "",
    phoneNumber: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(null);
  }

  async function handleSendOtp() {
    if (!form.name.trim() || !form.email.trim() || !form.phoneNumber.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phoneNumber: form.phoneNumber.trim(),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string | string[];
        } | null;
        const message = data?.message;
        throw new Error(
          Array.isArray(message)
            ? message.join(", ")
            : message || "Failed to create user. Please try again.",
        );
      }

      navigate("/code", { state: { email: form.email.trim() } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="p-6">
        <ProgressBar label="Verify" percentage={25} />
      </div>
      <div className="flex items-center justify-center">
        <EmailVerificationForm
          values={form}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </div>
      <div className="flex flex-col items-center gap-3 p-6">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button
          type="button"
          onClick={handleSendOtp}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl bg-linear-to-r from-[#6B38D4] to-[#FD56A7] shadow-lg hover:opacity-90 transition hover:cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send OTP"} <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default VerificationDetails;
