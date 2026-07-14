import Image from "next/image";
import { Button } from "@/components/ui/button";

const navLinks = ["Markets", "Platforms", "Company", "Resources"];

export function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 glass-nav border-b border-[#1e293b]/60">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 lg:px-8">
        <a href="#" className="flex items-center">
          <Image
            src="/fastone-logo-text2.svg"
            alt="FOGM"
            width={120}
            height={23}
            priority
            className="h-6 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-[#94a3b8] transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-4">
          <a
            href="#"
            className="hidden text-sm text-[#94a3b8] transition-colors hover:text-white sm:block"
          >
            Login
          </a>
          <Button className="h-9 rounded-lg border-0 bg-[#6391f5] px-5 text-sm font-medium text-white hover:bg-[#5280e8]">
            Open Live Account
          </Button>
        </div>
      </div>
    </header>
  );
}
