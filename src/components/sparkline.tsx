interface SparklineProps {
  data: number[];
  positive?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export function Sparkline({
  data,
  positive = true,
  className = "",
  fullWidth = false,
}: SparklineProps) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = fullWidth ? 200 : className?.includes("w-32") ? 128 : 80;
  const height = className?.includes("h-16") ? 64 : className?.includes("h-10") ? 40 : 32;
  const padding = 2;

  const points = data
    .map((value, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      width={fullWidth ? "100%" : width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      <polyline
        points={points}
        stroke={positive ? "#22c55e" : "#ef4444"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
