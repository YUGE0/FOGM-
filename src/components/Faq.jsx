import { useState } from "react";
import "./Faq.css";

const Faq = ({ questions }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="grid grid-cols-1">
      {questions.map((item, index) => (
        <div key={index} className="mb-4 text-[#D1D1D1]">
          <div
            className={`text-sm lg:text-base flex justify-between items-center p-3 border cursor-pointer font-bold transition-colors duration-300 border-[#4575FF] ${
              activeIndex === index ? "bg-[#000]/30" : "bg-[#000]/30"
            }`}
            onClick={() => toggleQuestion(index)}
          >
            <span>{item.question}</span>
            <span>{activeIndex === index ? "-" : "+"}</span>
          </div>
          {activeIndex === index && (
            <div className="p-3   border border-t-0 border-[#4575FF] bg-[#000]/30 text-left">
              <div dangerouslySetInnerHTML={{ __html: item.answer }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Faq;
