import Header from "../components/Header";
import TitleArea from "../components/TitleArea";

function AppComingSoon() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Platform", href: "" },
    { name: "Coming Soon" },
  ];
  return (
    <div className="bg-[#030B20]">
      <Header />
      <div className="pt-8 lg:pt-6 lg:py-0 md:pt-10">
        <div className="max-w-7xl mx-auto text-center lg:pt-10 ">
          <TitleArea
            title={breadcrumbPaths[2].name}
            breadcrumbPaths={breadcrumbPaths}
          />
        </div>
      </div>
      <section className="py-16 lg:py-32 ">
        <div className="flex justify-center items-center text-white md:text-3xl container mx-auto">
          <h3>The app will be available soon!</h3>
        </div>
      </section>
    </div>
  );
}

export default AppComingSoon;
