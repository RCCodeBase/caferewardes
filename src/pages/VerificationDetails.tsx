import { FaArrowRight } from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";
import EmailVerificationForm from "../components/EmailVerificationForm";

const VerificcationDetails = () => {
  return (
    <div className="flex flex-col h-full justify-between">
      <div className="p-6">
        <ProgressBar label="Verify" percentage={25} />
      </div>
      <div className="flex items-center justify-center ">
        <EmailVerificationForm />
      </div>
      <div className="flex justify-center p-6">
        <button className="flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl bg-linear-to-r from-[#6B38D4] to-[#FD56A7] shadow-lg hover:opacity-90 transition hover:cursor-pointer">
          Send OTP <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default VerificcationDetails;
