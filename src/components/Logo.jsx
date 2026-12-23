export default function Logo({ className = "", alt = "FOGM" }) {
  return (
    <span className={`flex shrink-0 items-center ${className}`.trim()}>
      <img className="block h-7 w-auto max-[1180px]:h-6" src="/images/17_FOGM_logo_white_transparent.svg" alt={alt} />
    </span>
  );
}
