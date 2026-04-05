import Header from "../components/Header";
import InstantAccount from "../components/InstantAccount";
import TitleBgCenter from "../components/TitleBgCenter";

function Events() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    // { name: "", href: "" },
    { name: "Events & Webinars" },
  ];
  return (
    <div className="bg-[#030B20] relative">
      <Header mode={"light"} />
      <div className="">
        <TitleBgCenter
          title="Events & Webinars"
          description=""
          breadcrumbPaths={breadcrumbPaths}
        />
      </div>
      <h2 className="text-xl lg:!text-6xl font-bold lg:mt-16 uppercase text-center text-white !bg-clip-text pb-12">
        Coming Soon
      </h2>

      <InstantAccount />
    </div>
  );
}

export default Events;
