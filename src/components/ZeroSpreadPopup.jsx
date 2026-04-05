import { FaCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";
import { ImCancelCircle } from "react-icons/im";
import { useEffect, useRef } from "react";

const ZeroSpreadPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleClose();
    handleRedirectNew(isLogin);
  };

  const innerDiv = useRef(null);

  function handleClose() {
    sessionStorage.setItem("zeroSpreadVisited", true);
    onClose(false);
  }

  // 🧠 Detect outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (innerDiv.current && !innerDiv.current.contains(event.target)) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 flex justify-center items-center z-[10000] backdrop-blur-sm bg-black/20  ">
      <div
        ref={innerDiv}
        className="bg-gradient-to-b from-[#5C79FF] to-[#1A1F3C] text-white rounded-2xl shadow-2xl w-[350px] sm:w-[420px] relative "
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="cursor-pointer absolute z-50 -top-3 -right-3 bg-[#5C79FF] text-white w-7 h-7 flex items-center justify-center rounded-full hover:bg-blue-600 transition"
        >
          <ImCancelCircle size={25} />
        </button>

        {/* Header */}
        <div className="text-center py-4 px-4 border-b border-white/10">
          <h2 className="text-lg font-semibold">
            Introducing <span className="font-bold">ZERO SPREAD</span> Account
          </h2>
        </div>

        {/* Content */}
        <div className="p-1">
          <div className="bg-[#0C1024]  rounded-b-2xl space-y-3 p-6">
            <div className="bg-[#fff]/10 py-1.5">
              <h3 className="text-center text-[#8CA1FF] font-medium text-lg mb-2">
                Trade with 0 Spread
              </h3>
            </div>
            <div className="">
              <ul className="space-y-3 text-sm">
                {[
                  "0 Spread on major instruments",
                  "0 Commission",
                  "Deposit upto $1000",
                  "Access wide range of products",
                  "Negative balance protection",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-2 text-sm"
                  >
                    <span className="text-[#4575FF] text-lg">
                      <FaCircleCheck />
                    </span>
                    <span
                      className={`${
                        item.includes("0 ") ||
                        item.includes("Access") ||
                        item.includes("Negative")
                          ? "font-bold"
                          : "font-medium"
                      }`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Button */}
            <div className="text-center mt-4">
              <button className="bg-[#5C79FF] hover:bg-[#4765E5] text-white px-4 py-2 rounded-lg w-full transition font-medium">
                <Link to="#" onClick={(e) => handleLinkClick(e, false)}>
                  Open Zero Spread Account
                </Link>
              </button>
            </div>

            {/* Learn More */}
            <p className="text-center text-[#8CA1FF] text-sm mt-3 hover:underline cursor-pointer">
              <Link to={"/account-comparison"} onClick={handleClose}>
                Learn More
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZeroSpreadPopup;
