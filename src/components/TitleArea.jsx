import Breadcrumbs from "./Breadcrumbs";

const TitleArea = ({ title, description, breadcrumbPaths }) => {
  return (
    <div className="pt-28  md:pt-16 relative z-10">
      <h2 className="text-xs md:text-base text-white lg:pb-10">
        {breadcrumbPaths && (
          <Breadcrumbs paths={breadcrumbPaths} currentTitle="Pricing Model" />
        )}
      </h2>
      {title && (
        <h1 className=" uppercase mt-4 text-3xl pt-6 pb-3 md:pt-0 md:pb-0 lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#4575FF] to-[#92AEFF]">
          {title}
        </h1>
      )}
      {description && (
        <p className="text-gray-300 mt-2 lg:mt-4 text-sm md:text-sm lg:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default TitleArea;
