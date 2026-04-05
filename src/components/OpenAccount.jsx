import { Link } from "react-router-dom";
import { handleRedirect } from "../lib/redirectLocationHandler";
const OpenAccount = () => {
  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleRedirect(isLogin);
  };

  return (
    <div className="mt-12 lg:mx-10 flex  justify-between   border-2 border-[#4575FF] shadow-xl/30  rounded-xl p-4 items-center gap-4">
      <div className=" text-white text-sm lg:text-xl font-bold  rounded-md ">
        Start Trading Now
      </div>
      <Link to="#" onClick={(e) => handleLinkClick(e, false)}>
        <button className="bg-white text-sm lg:text-base text-black px-6 py-3 border-2 border-[#fff] rounded-xl cursor-pointer">
          Open Account Now
        </button>
      </Link>
    </div>
  );
};

export default OpenAccount;
