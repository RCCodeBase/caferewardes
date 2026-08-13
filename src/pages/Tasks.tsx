import { FaArrowRight, FaCamera, FaStar } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import TaskCard from "../components/Taskcard";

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
        accept="image/*"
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
  const [instagramProof, setInstagramProof] = useState<string | null>(null);
  const [reviewProof, setReviewProof] = useState<string | null>(null);
  const isComplete = Boolean(instagramProof && reviewProof);

  function handleProofChange(
    setter: (value: string) => void,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setter(reader.result as string);
    };
    reader.readAsDataURL(file);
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
            embedded
          />
          <ProofUpload
            preview={instagramProof}
            onChange={(event) => handleProofChange(setInstagramProof, event)}
          />
          
        </TaskSection>
        <TaskSection>
          <TaskCard
            icon={<FaStar className="text-gray-500 text-xl" />}
            title="Leave a Google Review"
            actionText="Open Link"
            embedded
          />
          <ProofUpload
            preview={reviewProof}
            onChange={(event) => handleProofChange(setReviewProof, event)}
          />
        </TaskSection>
        <p className="text-sm text-gray-500"> Instructions : Follow us on Instagram  and leave a review on Google and take screenshots of our page and upload it here</p>
      </div>
      {/* Bottom Section */}
      <div className="flex justify-center p-6 items-center">
        <button
          disabled={!isComplete}
          className={`flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl shadow-lg transition hover:cursor-pointer ${
            isComplete
              ? "bg-gradient-to-r from-[#6B38D4] to-[#FD56A7] hover:opacity-90"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Submit for verification
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Tasks;
