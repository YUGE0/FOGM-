import "./CtaBox1.css";
const CtaBox = ({
  heading,
  description,
  buttonText,
  buttonImage,
  sectionColor,
  opacity,
}) => {
  return (
    <section
      className={`border border-[#4575FF] bg-[${sectionColor}]/${opacity} rounded-2xl  `}
    >
      <div className="lg:container relative lg:mx-auto">
        <div className="flex justify-center items-center text-center">
          <div className="max-w-2xl p-3">
            <h2 className="font-bold text-xl lg:text-3xl my-2 text-[#fff]">
              {heading}
            </h2>
            <p className="font-light text-sm  lg:text-lg my-2">{description}</p>
            <button className="my-3">
              <a
                href="https://wa.me/+971521651531?text=Hello, I would like to chat with you!"
                className="py-2 px-3 flex justify-center items-center text-center hover:opacity-90 rounded-xl bg-[#fff] text-[#000] "
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  {buttonImage && (
                    <img
                      src={buttonImage}
                      alt="Chat Icon"
                      className="imgbtn-2"
                    />
                  )}
                </div>
                <p>{buttonText}</p>
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBox;
