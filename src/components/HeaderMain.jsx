import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";

const menuItems = [
  {
    title: "Trading",
    href: null,
    submenu: [
      { title: "Pricing Model", href: "/pricing-model" },
      { title: "Account Comparison", href: "/account-comparison" },
      {
        title: "Open Live Account",
        href: "#",
        onClick: (e) => handleLinkClick(e, false),
      },
      {
        title: "Open Demo Account",
        href: "#",
        onClick: (e) => handleLinkClick(e, false),
      },
    ],
  },
  {
    title: "Markets",
    href: null,
    submenu: [
      { title: "Currencies", href: "/currencies" },
      { title: "Metals", href: "/metals" },
      { title: "Energy", href: "/energy" },
      { title: "Indices", href: "/indices" },
      { title: "CFD", href: "/cfd" },
    ],
  },
  // {
  //   title: "Platforms",
  //   href: null,
  //   submenu: [
  //     { title: "MetaTrader 4", href: "/metatrader4" },
  //     { title: "MetaTrader 5", href: "/metatrader5" },
  //   ],
  //   orientation: "fo-horizontal",
  // },
  {
    title: "News",
    href: "/market-updates",
    // submenu: [{ title: "Market Updates", href: "/market-updates" }],
  },
  {
    title: "Company",
    href: null,
    submenu: [
      { title: "About FOGM", href: "/about" },
      { title: "Our Journey", href: "/journey" },
      { title: "Why choose FOGM?", href: "/why-choose-us" },
      { title: "Contact Us", href: "/contact" },
      { title: "Regulation", href: "/regulation" },
      { title: "KYC AML", href: "/kyc-aml" },
      { title: "Legal", href: "/legal" },
      { title: "Data Protection", href: "/data-protection" },
      { title: "Complaints", href: "/complaints" },
      { title: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Partners",
    href: "/introducing-broker", // Direct link
    submenu: [], // No submenu
  },
  {
    title: "Gold Live",
    href: "/insights", // Direct link
    submenu: [], // No submenu
  },
];

function HeaderMain() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);

  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleRedirectNew(isLogin);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper function to toggle dropdowns
  const toggleMenu = (menu) => {
    setExpandedMenu((prev) => (prev === menu ? null : menu));
  };
  return (
    <header
      id="main-navbar"
      className={`fixed left-0 w-full z-40 text-white shadow-md transition-all duration-300 ${
        scrolled ? "top-0" : "top-20 sm:top-14 md:top-12"
      }`}
    >
      {/* Blur on a non-interactive layer — backdrop-filter on the fixed header itself can steal taps on mobile Safari */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[#0b132e]/50 backdrop-blur-md pointer-events-none"
      />
      <div className="relative xl:container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center space-x-2 py-6 padding-4k">
            <img
              src="../../fastone-logo-text2.png"
              alt="FOGM"
              className="h-8 xl:p-20 xl:py-0 img-4k"
            />
          </div>
        </Link>
        {/* Desktop Nav Links */}
        <div className="hidden lg:flex text-sm font-semibold">
          <ul className="flex items-center space-x-1.5 lg:space-x-2 2xl:space-x-6">
            {menuItems.map((items) => (
              <li
                className="relative group hover:text-blue-600"
                key={items.title}
              >
                <div className="px-2 2xl:px-4 hover:text-blue-600 cursor-pointer py-6">
                  <a href={items.href} className="title-4k2">
                    {" "}
                    {items.title}
                  </a>
                </div>
                {items.submenu && items.submenu.length > 0 && (
                  <ul className="absolute top-full -translate-y-2 left-0 mt-2 text-left hidden group-hover:block bg-[#000]/80 shadow-lg rounded-b-md min-w-[250px] z-10 space-y-1 border border-[#4575FF] rounded-md">
                    {items.submenu.map((submenuitem) => (
                      <Link
                        key={submenuitem.title}
                        to={submenuitem.href}
                        onClick={(e) =>
                          submenuitem.onClick && handleLinkClick(e, false)
                        }
                      >
                        <li
                          className="block px-4 py-4 my-1 hover:bg-[#585858] text-[#fff] hover:rounded-md text-nowrap"
                          key={submenuitem.title}
                        >
                          {submenuitem.title}
                        </li>
                      </Link>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={(e) => handleLinkClick(e, true)}
            className="border border-white px-4 py-1.5 rounded-md hover:bg-white hover:text-black transition title-4k2 text-nowrap cursor-pointer"
          >
            Log in
          </button>
          <button
            onClick={(e) => handleLinkClick(e, false)}
            className="border border-white bg-white text-black px-4 py-1.5 rounded-md hover:bg-gray-200 transition title-4k2 text-nowrap  cursor-pointer"
          >
            Create Account
          </button>
        </div>
        {/* Mobile Menu Icon */}
        <div className="lg:hidden">
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="p-2 -mr-2 cursor-pointer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-6 pb-4 pt-2 bg-blue transform transition-all duration-500 ease-in-out"
          style={{
            background: "linear-gradient(to bottom, #0b132e 0%, #1c2740 100%)", // linear-gradient(to bottom, #0b132e 0%, #1a2340 50%, #314e91 100%)
          }}
        >
          <nav className="flex flex-col space-y-7 text-sm font-semibold">
            {menuItems?.map((items) => (
              <div key={items?.title}>
                <div
                  onClick={() => toggleMenu(items?.title)}
                  className="flex justify-between items-center cursor-pointer"
                >
                  <span>
                    <a href={items?.href}>{items?.title}</a>
                  </span>
                  {items?.submenu?.length > 0 && (
                    <span>{expandedMenu === items?.title ? "▲" : "▼"}</span>
                  )}
                </div>
                {items?.submenu && (
                  <ul className="mt-2 ml-4 text-white space-y-3">
                    {expandedMenu === items?.title &&
                      items?.submenu?.map((submenuitem) => (
                        <li
                          className="hover:underline"
                          key={submenuitem?.title}
                        >
                          <Link
                            to={submenuitem.href}
                            onClick={(e) =>
                              submenuitem.onClick && handleLinkClick(e, false)
                            }
                          >
                            {submenuitem.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <div className="mt-4 flex flex-col space-y-3">
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, true)}
              className="border border-white px-4 py-2 rounded-md hover:bg-white hover:text-black transition cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, false)}
              className="bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200 transition cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default HeaderMain;
