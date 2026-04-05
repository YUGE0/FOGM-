import Header from "../components/Header";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";

function Regulations() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Company", href: "" },
    { name: "Regulations" },
  ];
  return (
    <div className="bg-[#030B20]">
      <Header />
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute top-0 left-0  w-full object-cover"
      />
      <div className="pt-10 text-center">
        <div className="container mx-auto text-center lg:py-10">
          <TitleArea title="Regulations" breadcrumbPaths={breadcrumbPaths} />
        </div>
      </div>

      <section>
        <div className="flex justify-center">
          <div className="md:max-w-2xl lg:max-w-3xl relative">
            <img src="/images/REGULATION.png" alt="regulation" />
          </div>
        </div>
      </section>

      <section className="container mx-auto relative bg-[#030B20]">
        <FastOneRegulations />
      </section>
      <section className="container mx-auto relative">
        <div className="flex justify-center items-center py-10 lg:py-0  lg:pb-32">
          <div className="max-w-3xl  bg-gradient-to-b from-[#4575FF] to-[#92AEFF]  p-0.5 rounded-xl">
            <div className="text-[#D1D1D1] bg-[#030B20] px-6 py-10  rounded-xl">
              <p className="mb-4">
                <strong>
                  FOGM Limited is authorised and
                  regulated by the FSC (Financial Services Commission) No.
                  C113011860
                </strong>
              </p>
              <p className="mb-3">Are my funds segregated?</p>
              <p>
                FOGM Limited ensure a clear
                segregation between money belonging to retail clients and money
                that belongs to the firm. Retail client money is transferred to
                a segregated client money bank account. In the unlikely event of
                FOGM Limited insolvency, segregated
                client funds cannot be used for reimbursement to FOGM Limited's
                creditors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto relative bg-[#0A324F]/20 mb-6">
        <div className="text-sm lg:text-lg  text-white text-center flex justify-center items-center">
          <p className="max-w-3xl py-3">
            FOGM does not offer investment advice. Trading in
            leveraged products carries significant risk and may not be suitable
            for all investors.
          </p>
        </div>
      </section>
      <InstantAccount />
    </div>
  );
}

export default Regulations;

function FastOneRegulations() {
  const regulations = [
    {
      title:
        "Securities and Commodities Authority License Dubai, United Arab Emirates (SCA)",
      icon: "/images/SCA.png",
    },
    {
      title: "Financial Services Commission Mauritius",
      icon: "/images/fscmauritius.png",
    },
    {
      title: "Financial Services Regulatory Authority Saint Lucia",
      icon: "/images/FSR.png",
    },
  ];

  return (
    <section className="w-full bg-[#030B20] text-[#D1D1D1] lg:py-16 flex flex-col items-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-semibold mb-3 text-center">
        FOGM Regulations
      </h2>

      {/* Subtitle */}
      <p className="text-center text-sm md:text-base text-gray-300 max-w-xl mb-12">
        FOGM operates through licensed and regulated entities
        across multiple jurisdictions.
      </p>

      {/* Cards */}
      <div className="flex flex-col gap-4 ">
        {regulations.map((item, i) => (
          <div
            key={i}
            className=" lg:min-w-3xl flex items-center gap-3 border border-blue-500 rounded-lg p-4 hover:bg-blue-900/50 transition"
          >
            <img
              src={item.icon}
              alt="icon"
              className="w-8 h-8 object-contain"
            />
            <p className="text-sm md:text-base font-medium">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Bottom Text */}
      <div className="border border-blue-500 rounded-lg p-6 max-w-3xl mt-10 text-sm md:text-base leading-relaxed space-y-2">
        <p>
          <span className="font-semibold">Professional Traders</span>{" "}
          Individuals who understand market risk and seek stable,
          execution-focused trading environments.
        </p>
        <p>
          <span className="font-semibold">Introducing Brokers & Educators</span>{" "}
          Partners looking for long-term alignment, transparent revenue
          structures, and brand safety.
        </p>
        <p>
          <span className="font-semibold">Institutions & Prop Structures</span>{" "}
          Custom solutions designed for scale, compliance, and operational
          clarity.
        </p>
      </div>
    </section>
  );
}
