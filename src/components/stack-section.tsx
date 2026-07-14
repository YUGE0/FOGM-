"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type StackSectionProps = {
  children: React.ReactNode;
  index: number;
  tone?: "base" | "raised" | "footer";
  className?: string;
};

const toneClasses = {
  base: "bg-bg-base",
  raised: "bg-bg-section",
  footer: "bg-bg-footer",
} as const;

export function StackSection({
  children,
  index,
  tone = "base",
  className,
}: StackSectionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [mobileStack, setMobileStack] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const update = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setMobileStack(false);
        return;
      }

      setMobileStack(content.scrollHeight <= window.innerHeight * 1.05);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(content);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const zIndex = (index + 1) * 10;

  return (
    <div
      className={cn(
        "relative w-full",
        toneClasses[tone],
        mobileStack && "max-lg:sticky max-lg:top-0 max-lg:min-h-dvh",
        "lg:sticky lg:top-0 lg:min-h-screen",
        index > 0 &&
          "shadow-[0_-24px_48px_-12px_rgba(0,0,0,0.55)]",
        className
      )}
      style={{ zIndex }}
    >
      <div
        ref={contentRef}
        className={cn(
          "relative w-full",
          toneClasses[tone],
          mobileStack &&
            "max-lg:flex max-lg:min-h-dvh max-lg:flex-col max-lg:justify-center",
          "lg:min-h-screen"
        )}
      >
        {children}
      </div>
    </div>
  );
}
