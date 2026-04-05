import Breadcrumbs from "./Breadcrumbs";

const TitleAreaCenter = ({
  title,
  description,
  breadcrumbPaths,
  defaultWidth = true,
}) => {
  return (
    <div className={`text-center py-8`}>
      <div className="container mx-auto ">
        <div className={`${defaultWidth ? "pta-width" : ""} pt-20`}>
          {breadcrumbPaths && (
            <Breadcrumbs paths={breadcrumbPaths} currentTitle="Pricing Model" />
          )}
          <div className="pt-8 lg:pt-12 space-y-5">
            {title && (
              <h1 className="text-2xl lg:text-6xl uppercase font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-base lg:leading-[24px] text-white">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleAreaCenter;
