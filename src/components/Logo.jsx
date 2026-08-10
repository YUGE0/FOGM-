// The official FOGM gradient logo (bull mark + wordmark), trimmed to its
// content bounds with the white matte removed so it sits on any surface.
export default function Logo({ className = "", alt = "FOGM" }) {
  return <img className={`logo ${className}`.trim()} src="/images/fogm-logo.png" alt={alt} />;
}
