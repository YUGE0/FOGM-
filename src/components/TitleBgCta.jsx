import "./TitleBgCenter.css";

const TitleBgCta = ({
  title,
  description,
  backgroundImage,
  buttonText,
  buttonUrl,
}) => {
  return (
    <div className={`relative  text-center border-t border-white `}>
      <div className="absolute inset-0 bg-primary z-0"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          {title && <h1 className="text-4xl font-bold">{title}</h1>}
          {description && <p className="text-lg">{description}</p>}
          {buttonText && buttonUrl && (
            <a
              href={buttonUrl}
              className="inline-block text-center font-medium  bg-primary hover:opacity-90 px-6 py-3 rounded-[0.625rem] text-[1.125rem] min-w-[12rem] max-w-[14rem]"
            >
              {buttonText}
            </a>
          )}
        </div>
        <div>
          <img src={backgroundImage} alt="" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
};

export default TitleBgCta;
