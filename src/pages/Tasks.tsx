import { FaArrowRight, FaCamera, FaStar } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import TaskCard from "../components/Taskcard";

import {
  getAccessToken,
  setScreenshotsVerified,
} from "../lib/session";

const API_URL = import.meta.env.VITE_API_URL;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

interface ScreenshotVerifiedResponse {
  verified: boolean;
}

interface ProofImage {
  file: File;
  preview: string;
}

interface ProofUploadProps {
  preview: string | null;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function ProofUpload({ preview, onChange }: ProofUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      {/* <h2 className="mb-2 text-sm font-bold text-gray-900 text-center">Proof of Task</h2> */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-violet-200 bg-[#f7f5fb] px-4 py-4 text-gray-500 transition hover:border-violet-300 hover:bg-violet-50"
      >
        {preview ? (
          <img
            src={preview}
            alt="Uploaded screenshot preview"
            className="max-h-14 rounded-lg object-contain"
          />
        ) : (
          <>
            <FaCamera className="text-base text-gray-500" />
            <span className="text-xs font-medium">Tap to upload screenshot</span>
          </>
        )}
      </button>
    </div>
  );
}

interface TaskSectionProps {
  verified?: boolean;
  children: ReactNode;
}

function TaskSection({ verified = false, children }: TaskSectionProps) {
  return (
    <section
      className={`space-y-3 rounded-2xl border p-4 shadow-sm ${
        verified ? "border-pink-100 bg-pink-50" : "border-gray-200 bg-white"
      }`}
    >
      {children}
    </section>
  );
}

const Tasks = () => {
  const navigate = useNavigate();
  const [instagramProof, setInstagramProof] = useState<ProofImage | null>(null);
  const [reviewProof, setReviewProof] = useState<ProofImage | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isComplete = Boolean(instagramProof && reviewProof);

  function handleProofChange(
    setter: (value: ProofImage) => void,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setError("Only jpeg, png, and webp screenshots are allowed.");
      event.target.value = "";
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      setter({ file, preview: reader.result as string });
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!instagramProof || !reviewProof || isSubmitting) return;

    const accessToken = getAccessToken();
    if (!accessToken) {
      setError("Please verify your email first.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setScreenshotsVerified(false);

    try {
      const formData = new FormData();
      formData.append("screenshots", instagramProof.file);
      formData.append("screenshots", reviewProof.file);

      const response = await fetch(`${API_URL}/screenshots`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as
        | (ScreenshotVerifiedResponse & {
            message?: string | string[];
          })
        | null;

      console.log("screenshots response:", JSON.stringify(data, null, 2));

      if (!response.ok) {
        const message = data?.message;
        throw new Error(
          Array.isArray(message)
            ? message.join(", ")
            : message || "Failed to upload screenshots. Please try again.",
        );
      }

      if (!data?.verified) {
        throw new Error(
          "Screenshots could not be verified. Please upload clearer proof and try again.",
        );
      }

      setScreenshotsVerified(true);
      navigate("/spinner");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Top Section */}
      <div className="p-6">
        <ProgressBar label="Tasks" percentage={50} />
      </div>
      <div className="space-y-4 p-6">
        <TaskSection>
          <TaskCard
            icon={<FaCamera className="text-pink-500 text-xl" />}
            title="Follow us on Instagram"
            actionText="Open Link"
            actionUrl="https://www.instagram.com/retrocafe_insta?igsi=MjFvdnd4bTQ0am54"
            embedded
          />
          <ProofUpload
            preview={instagramProof?.preview ?? null}
            onChange={(event) => handleProofChange(setInstagramProof, event)}
          />
          
        </TaskSection>
        <TaskSection>
          <TaskCard
            icon={<FaStar className="text-gray-500 text-xl" />}
            title="Leave a Google Review"
            actionText="Open Link"
            actionUrl="https://search.google.com/local/writereview?placeid=ChIJkVKrRnENCDsRoKomrrcMZS8"
            embedded
          />
          <ProofUpload
            preview={reviewProof?.preview ?? null}
            onChange={(event) => handleProofChange(setReviewProof, event)}
          />
        </TaskSection>
        <p className="text-sm text-gray-500"> Instructions : Follow us on Instagram  and leave a review on Google and take screenshots of our page and upload it here</p>
      </div>
      {/* Bottom Section */}
      <div className="flex flex-col justify-center p-6 items-center gap-3">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button
          type="button"
          disabled={!isComplete || isSubmitting}
          onClick={handleSubmit}
          className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition hover:cursor-pointer ${
            isComplete && !isSubmitting
              ? "bg-gradient-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {isSubmitting ? "Uploading..." : "Submit for verification"}
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Tasks;
