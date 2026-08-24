import { useNavigate } from "react-router-dom";
import { MdVerifiedUser } from "react-icons/md";
import logo from "../assets/logo.png";
import { IoTrophy, IoCheckboxSharp } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-around items-center h-full py-5">
      <div className="flex flex-col justify-center items-center">
        <img src={logo} alt="logo" width={180} height={180} />
        <h1 className="text-3xl font-display font-extrabold text-[#191C1E]">
          Complete tasks.
        </h1>
        <h1 className="text-4xl font-display font-extrabold bg-linear-to-r from-[#9C27B0] to-[#FD56A7] bg-clip-text text-transparent">
          Spin. Win.
        </h1>
      </div>
      <div className="flex flex-col w-full ">
        <p className="text-1xl font-bold text-[#7B7486] mb-5 text-center">
          HOW IT WORKS
        </p>
        <div className="flex w-full justify-around px-5">
          <div className="flex flex-col items-center">
            <div className="bg-[#FFF]  rounded-full w-16 h-16  flex justify-center items-center mb-5">
              <MdVerifiedUser color="#6B38D4 " size={35} />
            </div>
            <p className="font-semibold">Verify</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-[#FFF]  rounded-full w-16 h-16  flex justify-center items-center mb-5">
              <IoCheckboxSharp color="#6B38D4 " size={35} />
            </div>
            <p className="font-semibold">Complete Tasks</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-[#FFF]  rounded-full w-16 h-16  flex justify-center items-center mb-5">
              <IoTrophy color="#6B38D4 " size={35} />
            </div>
            <p className="font-semibold">Spin & Win</p>
          </div>
        </div>
      </div>
      <div>
        <button
          type="button"
          onClick={() => navigate("/verificationdetails")}
          className="flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-lg rounded-xl bg-linear-to-r from-[#6B38D4] to-[#FD56A7] shadow-lg hover:opacity-90 transition hover:cursor-pointer"
        >
          Get Started <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Home;
