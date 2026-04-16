type StemmaPlaceholderProps = {
  comune: string;
};

export default function StemmaPlaceholder({ comune }: StemmaPlaceholderProps) {
  const initials = comune
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div className="mx-auto w-24">
      <svg viewBox="0 0 120 140" className="h-24 w-24">
        <path
          d="M60 8C45 24 24 24 10 24v44c0 34 24 53 50 64 26-11 50-30 50-64V24C96 24 75 24 60 8Z"
          fill="#2563eb"
          stroke="#0f172a"
          strokeWidth="4"
        />
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fontSize="26"
          fontWeight="700"
          fill="#f8fafc"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}
