import ContactForm from "../components/ContactForm";
import Header from "../components/Header";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";
import { useInView } from "react-intersection-observer";
import ContactFormAnimation from "../assets/ContactHeroAnimation.json";
import Lottie from "lottie-react";

function ContactUs() {
  const { ref: ref, inView: inView } = useInView({
    triggerOnce: false, // play once
    threshold: 0.5, // 50% of element should be visible
  });
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Company", href: "" },
    { name: "Contact Us" },
  ];

  const contactdetail = [
    {
      title: "Address Information",
      description:
        "The Cubicle, Suite 110 , 35-37, Royal Road, Phoenix, Republic of  Mauritius.",
      imagepath: "/images/contactus/addr.png.png",
      social: false,
    },
    {
      title: "Mail and Phone Number",
      description:
        "Email: support@fogm.com\nPhone: +230 698 3426",
      imagepath: "/images/contactus/contact-mail.png.png",
      social: false,
    },
    {
      title: "Stay in Touch",
      description: "",
      imagepath: "/images/contactus/share.png.png",
      social: true,
    },
  ];

  function ContactusDetails({ title, description, imagepath, social }) {
    return (
      <div
        className={`flex-1 flex flex-col justify-center items-center p-2 lg:p-6 ${
          !social && "md:border-r-1"
        } border-[#ccc] `}
      >
        {imagepath && (
          <div>
            <img src={imagepath} alt="address icon" className="h-10 mb-2" />
          </div>
        )}
        {title && (
          <h3 className="font-medium text-[#FFFFFF] text-sm lg:text-lg mb-2">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-center text-[#fff] text-xs lg:text-sm whitespace-pre-line">
            {description}
          </p>
        )}

        {social && (
          <div className="flex justify-center items-center gap-2 md:gap-4 text-white text-lg">
            <a
              href="https://www.instagram.com/fastone_global/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="./images/contactus/instagram.png"
                alt="Instagram"
                className="hover:brightness-125 h-10  transition"
              />
            </a>
            <a
              href="https://www.facebook.com/FastoneMarkets"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="./images/contactus/f1fb3.png"
                alt="Facebook"
                className="hover:brightness-125 h-10  transition"
              />
            </a>
            <a
              href="https://x.com/Fastone_Markets"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="./images/contactus/X.png"
                alt="Twitter"
                className="hover:brightness-125 h-8  transition"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/vibhs-financials-ltd-mauritius"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="./images/contactus/linkedin.png"
                alt="LinkedIn"
                className="hover:brightness-125 h-8  transition"
              />
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#030B20]">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute w-full top-0 left-0 object-cover"
      />
      <Header />
      <div className="pt-6 lg:pt-10 lg:pb-6 md:py-10">
        <div className="container mx-auto text-center lg:py-10">
          <TitleArea title="Contact us" breadcrumbPaths={breadcrumbPaths} />
        </div>
      </div>

      <div className="flex justify-center items-center relative z-10" ref={ref}>
        <div className="  ">
          {inView ? (
            <div className="relative">
              <Lottie animationData={ContactFormAnimation} loop={false} />
              <p
                onClick={() => {
                  const address =
                    "The Cubicle, Suite 110, 35-37, Royal Road, Phoenix, Republic of Mauritius";
                  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    address,
                  )}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
                className="hidden absolute top-12 left-[34%] rounded-full p-9 sm:block cursor-pointer hover:bg-white/10"
              ></p>
              <p
                onClick={() => window.open("tel:+2306983426")}
                className="hidden absolute top-12 left-[47%] rounded-full p-9 sm:block cursor-pointer hover:bg-white/10"
              ></p>
              <a
                href="mailto:support@fogm.com"
                className="hidden absolute top-12 left-[60%] rounded-full p-9 sm:block cursor-pointer hover:bg-white/10"
              ></a>

              <p
                onClick={() => {
                  const address =
                    "The Cubicle, Suite 110, 35-37, Royal Road, Phoenix, Republic of Mauritius";
                  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    address,
                  )}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
                className="block absolute top-5 left-[33%] rounded-full p-5 sm:hidden cursor-pointer hover:bg-white/10"
              ></p>
              <p
                onClick={() => window.open("tel:+2306983426")}
                className="block absolute top-5 left-[46%] rounded-full p-5 sm:hidden cursor-pointer hover:bg-white/10"
              ></p>
              <a
                href="mailto:support@fogm.com"
                className="block absolute top-5 left-[59%] rounded-full p-5 sm:hidden cursor-pointer hover:bg-white/10"
              ></a>
            </div>
          ) : (
            <div className="">
              <img src="/images/contactHero.png" alt="form image" />
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto relative">
        <div className="flex flex-col justify-between items-center gap-4 py-6">
          <div>
            <h3 className="font-bold text-[#FFFFFF]  text-lg lg:text-2xl ">
              FOGM Limited (Mauritius)
            </h3>
          </div>
          <div className="grid grid-cols-1 px-6 py-3 md:py-0  md:px-0 gap-4 md:gap-0 md:flex md:justify-between items-center border-1 border-[#CCCCCC] rounded-xl">
            {contactdetail.map((detail) => (
              <ContactusDetails
                key={detail.title}
                title={detail.title}
                description={detail.description}
                imagepath={detail.imagepath}
                social={detail.social}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto relative">
        <ContactForm />
      </div>
      <InstantAccount />
    </div>
  );
}

export default ContactUs;
