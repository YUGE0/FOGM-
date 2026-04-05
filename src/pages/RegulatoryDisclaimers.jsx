import Header from "../components/Header";
import TitleBgCenter from "../components/TitleBgCenter";

function RegulatoryDisclaimers() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Company", href: "" },
    { name: "Legal", href: "/legal" },
    { name: "Regulatory Disclaimers" },
  ];
  return (
    <div className="bg-[#030B20] relative">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute w-full top-0 left-0"
      />
      <Header mode={"light"} />
      <div className="lg:pb-20 lg:pt-8">
        <TitleBgCenter
          title="Regulatory Disclaimers"
          description=""
          breadcrumbPaths={breadcrumbPaths}
        />
      </div>
      <section className="mt-5">
        <div className="container relative">
          <div className="row">
            <div className="col-12 space-y-1.5 about-text [&_h4]:capitalize [&_h4]:font-bold [&_h4]:bg-gradient-to-r [&_h4]:from-[#4575FF] [&_h4]:to-[#92AEFF] [&_h4]:text-transparent [&_h4]:bg-clip-text [&_p]:text-[#D1D1D1] [&_h2]:text-[#FFFFFF] [&_h2]:font-bold [&_h2]:text-4xl [&_h3]:text-[#FFFFFF] [&_h3]:text-[28px] [&_h3]:font-bold">
              <h3>
                Financial Services Commission (FSC) – Mauritius - Disclaimers
              </h3>
              <p>
                In issuing an Investment Dealer License to the Company, the
                Mauritius Financial Services Commission does not vouch:
              </p>
              <ul>
                <p>
                  For the reliability and financial soundness of the products
                  offered or products on which the company provides its service;
                  and
                </p>
                <p>
                  For the correctness of any statements or opinions expressed by
                  the company.
                </p>
              </ul>
              <p>
                The license issued by FSC to{" "}
                <strong>“FOGM LTD”</strong> relates
                to services on “securities” as defined under the Securities Act
                2005, and it does not authorize the company to provide similar
                services on other financial products.
              </p>
              <p>
                As per the Securities Act 2005, Securities include options,
                futures, forwards, and other derivatives whether on securities
                or commodities. Currency (FX) is a financial derivative and
                therefore falls under the definition of Securities.
              </p>
              <p>
                Every person/entity should deal with the company at their own
                risk and shall not be protected by any statutory compensation
                arrangements in Mauritius in any events whatsoever.
              </p>
              <p>
                Every person/entity proposing to trade on such products or with
                the company is recommended to seek independent advice on the
                investment viability and risk associated with such products and
                services proposed by the company.
              </p>
              <h2 className="mt-4 font-bold">Customer Acknowledgement</h2>
              <p>
                Customer(s) acknowledge(s) and confirm(s) that he(they)
                has(have) filled up an online account on{" "}
                <a href="https://www.fogm.com">
                  www.fogm.com
                </a>
                . By checking the box in the upload documents section of the
                open online account on{" "}
                <a href="http://fogm.com/">
                  www.fogm.com
                </a>
                , customer is digitally signing regulatory disclaimers.
              </p>
              <p>
                By digitally signing regulatory disclaimers, customer(s) hereby
                acknowledge(s) that he(they) has(have) received, read, and
                understand the regulatory disclaimers.
              </p>
              <p>
                I (We), the customer (customers) has(have) read and understand
                regulatory disclaimers and fully agree with them.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default RegulatoryDisclaimers;
