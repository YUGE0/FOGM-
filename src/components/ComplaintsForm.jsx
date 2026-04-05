import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { supabase } from "../services/supabase";
import toast from "react-hot-toast";
const ComplaintsForm = () => {
  const [isSumbitLoading, setIsSubmitLoading] = useState(false);
  const { ref: ref, inView: inView } = useInView({
    triggerOnce: false, // play once
    threshold: 0.5, // 50% of element should be visible
  });

  const handleSubmit = async (e) => {
    try {
      setIsSubmitLoading(true);
      e.preventDefault();
      const formData = new FormData(e.target);

      const name = formData.get("name").trim();
      const email = formData.get("email").trim();
      const mobileNo = formData.get("mobileNo").trim();
      const message = formData.get("message").trim();

      if (!name) {
        toast.error("Please enter your name");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        toast.error("Please enter a valid email");
        return;
      }

      const mobileRegex = /^[0-9]{10}$/; // 10 digit validation
      if (!mobileNo || !mobileRegex.test(mobileNo)) {
        toast.error("Please enter a valid 10-digit mobileNo number");
        return;
      }

      if (!message) {
        toast.error("Please enter a message");
        return;
      }

      const payload = {
        name,
        email,
        mobileNo,
        message,
        formType: "Complaint",
      };

      const { error } = await supabase.from("ContactUs").insert([payload]);

      if (error) {
        throw error;
      }

      e.target.reset();
      toast.success("Form submitted successfully!");
    } catch (error) {
      console.error("Submission failed:", error.message);
      toast.error("Error submitting form!");
    } finally {
      setIsSubmitLoading(false);
    }
  };

  return (
    <div
      ref={ref}
      className="flex flex-col md:flex-row gap-8 md:gap-3 lg:gap-0 justify-around  [&_h4]:text-white [&_h5]:text-white [&_label]:text-white py-10 lg:py-20"
    >
      <div className=" bg-[#126CAB]/20 max-w-sm lg:max-w-lg w-full  rounded-2xl p-4">
        <div className="font-Poppins font-semibold py-3">
          <p className="text-sm text-[#4575FF]">Complaint Form</p>
          <h4 className="">
            If you have any complaint, please fill below form. We will respond
            to your complaints within 1 day.
          </h4>
          {/* <h5 className="text-xl">Get in Touch!</h5> */}
        </div>
        <div className="font-Poppins pl-2">
          <form onSubmit={handleSubmit} className="font-semibold ">
            <div className="mb-2 flex flex-col gap-1.5">
              <label className="font-semibold text-sm">Name*</label>
              <input
                type="text"
                name="name"
                className="font-medium w-full rounded-lg p-2 mb-1 border-2 border-[#D1D5DB] bg-[#F8F8F8] focus:outline-none placeholder:text-[#CCC] capitalize text-sm"
                placeholder="John Doe"
                required
              />
            </div>
            <div className="mb-2 flex flex-col gap-1.5">
              <label className="mt-2 text-sm">Email id*</label>
              <input
                type="email"
                name="email"
                className="font-medium w-full rounded-lg p-2 mb-1 border-2 border-[#D1D5DB] bg-[#F8F8F8] focus:outline-none placeholder:text-[#CCC] text-sm"
                placeholder="example@gmail.com"
                required
              />
            </div>
            <div className="mb-2 flex flex-col gap-1.5">
              <label className="font-semibold mt-2 text-sm">
                Mobile Number*
              </label>
              <input
                type="Number"
                name="mobileNo"
                className="w-full rounded-lg p-2 mb-1 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none border-2 border-[#D1D5DB] bg-[#F8F8F8] placeholder:text-[#CCC] font-medium text-sm"
                placeholder="Enter Mobile No"
                required
              />
            </div>
            <div className="mb-2 flex flex-col gap-1.5">
              <label className=" mt-2 text-sm">Message*</label>
              <textarea
                rows="6"
                name="message"
                className="w-full rounded-lg p-2 mb-1 border-2 border-[#D1D5DB] bg-[#F8F8F8] focus:outline-none placeholder:text-[#CCC] font-medium text-sm"
                placeholder="your message..."
              ></textarea>
            </div>
            <button
              className="px-10 py-2 font-bold rounded-lg bg-[#13275C] border-white   border-1 mb-2 text-white cursor-pointer"
              type="submit"
              disabled={isSumbitLoading}
            >
              {isSumbitLoading ? "loading..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
      <div className=" flex  ">
        <div className="lg:max-w-lg">
          <img src="/images/ContactUsUpdated.png" alt="form image" />
        </div>
      </div>
    </div>
  );
};

export default ComplaintsForm;
