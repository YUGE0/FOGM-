// Official FOGM gradient logo (bull mark + wordmark).
export default function Logo({ className = "", alt = "FOGM" }) {
  return (
    <img
      className={`logo ${className}`.trim()}
      src="/images/19_FOGM_logo_gradient_transparent.svg"
      alt={alt}
    />
  );
}
