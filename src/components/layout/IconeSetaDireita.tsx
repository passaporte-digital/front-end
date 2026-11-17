type IconeSetaDireitaProps = {
  width?: number;
  height?: number;
  color?: string;
};

export default function IconeSetaDireita({
  width = 33,
  height = 31,
  color = "#779FE5",
}: IconeSetaDireitaProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 18L15 12L9 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}