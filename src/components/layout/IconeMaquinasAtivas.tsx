
type IconeMaquinasAtivasProps = {
  width?: number;
  height?: number;
  color?: string;
};

export default function IconeMaquinasAtivas({
  width = 37,
  height = 28,
  color = "#15B100",
}: IconeMaquinasAtivasProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 37 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M31 3L13.8125 25.6154L6 15.3357"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}