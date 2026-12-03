interface IconeSetaEsquerdaProps {
  color?: string;
  width?: number | string;
  height?: number | string;
}

export function IconeSetaEsquerda({
  color = "black",
  width = 24,
  height = 24,
}: IconeSetaEsquerdaProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 6L9 12L15 18"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}