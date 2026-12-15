export default function Logo({ className = "", alt = "FOGM" }) {
  return (
    <span className={`brand ${className}`.trim()}>
      <img className="logo-lockup" src="/images/17_FOGM_logo_white_transparent.svg" alt={alt} />
    </span>
  );
}
