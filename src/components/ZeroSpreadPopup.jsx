import { FaCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";
import { ImCancelCircle } from "react-icons/im";
import { useEffect, useRef } from "react";

const ZeroSpreadPopup = ({ isOpen, onClose }) => {
  const innerDiv = useRef(null);

  function handleClose() {
    try {
      sessionStorage.setItem("zeroSpreadVisited", true);
    } catch {
      // sessionStorage can throw in private browsing
    }
    onClose(false);
  }

  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleClose();
    handleRedirectNew(isLogin);
  };

  // Close on outside press (mouse + touch — mousedown alone fails on some mobiles)
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (innerDiv.current && !innerDiv.current.contains(event.target)) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex justify-center items-center p-4">
      {/* Blur/dim on a separate layer so it cannot steal taps from the dialog */}
      <button
        type="button"
        aria-label="Close popup"
        onClick={handleClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-default"
      />

      <div
        ref={innerDiv}
        role="dialog"
        aria-modal="true"
        className="relative z-10 bg-gradient-to-b from-[#5C79FF] to-[#1A1F3C] text-white rounded-2xl shadow-2xl w-full max-w-[350px] sm:max-w-[420px]"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="cursor-pointer absolute z-50 -top-3 -right-3 bg-[#5C79FF] text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-600 transition"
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
          <div className="bg-[#0C1024] rounded-b-2xl space-y-3 p-6">
            <div className="bg-[#fff]/10 py-1.5">
              <h3 className="text-center text-[#8CA1FF] font-medium text-lg mb-2">
                Trade with 0 Spread
              </h3>
            </div>
            <div>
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

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={(e) => handleLinkClick(e, false)}
                className="bg-[#5C79FF] hover:bg-[#4765E5] text-white px-4 py-2 rounded-lg w-full transition font-medium cursor-pointer"
              >
                Open Zero Spread Account
              </button>
            </div>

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
