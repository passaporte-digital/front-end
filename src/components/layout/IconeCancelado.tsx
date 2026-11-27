
interface IconeCanceladoProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  strokeWidth?: number;
}

export default function IconeCancelado({
  width = 25,
  height = 22,
  color = "#000000",
  strokeWidth = 4,
}: IconeCanceladoProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 25 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.5 2L2 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M2 2L22.5 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
