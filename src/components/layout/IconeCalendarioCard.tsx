
interface IconeCalendarioCardProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  strokeWidth?: number;
}

export default function IconeCalendarioCard({
  width = 24,
  height = 24,
  color = "#005bb5",
  strokeWidth = 1.8,
}: IconeCalendarioCardProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Argolas superiores */}
      <line x1="8.5" y1="2.5" x2="8.5" y2="5.5" />
      <line x1="12.5" y1="2.5" x2="12.5" y2="5.5" />
      <line x1="16.5" y1="2.5" x2="16.5" y2="5.5" />

      {/* Cabeçalho do calendário */}
      <path d="M5 4 H20 V8 H5 Z" />

      {/* Folha dobrada (parte frontal) */}
      <path d="M5 8 C5 12.5 3.5 16 1.5 18.5 H16.5 C18.5 16 20 12.5 20 8" />

      {/* Base traseira do calendário */}
      <path d="M5 18.5 V20.5 H20 V8" />
    </svg>
  );
}
