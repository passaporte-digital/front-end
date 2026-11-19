
type IconeSolicitacoesPendentesProps = {
  width?: number | string;
  height?: number | string;
  color?: string;
  backgroundColor?: string;
};

export default function IconeSolicitacoesPendentes({
  width = 33,
  height = 31,
  color = "#779FE5",
  backgroundColor = "transparent",
}: IconeSolicitacoesPendentesProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 33 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ backgroundColor, borderRadius: 7 }}
    >
      <path
        d="M30.25 15.4997C30.25 22.6334 24.0939 28.4163 16.5 28.4163C8.90608 28.4163 2.75 22.6334 2.75 15.4997C2.75 8.366 8.90608 2.58301 16.5 2.58301C24.0939 2.58301 30.25 8.366 30.25 15.4997Z"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M16.5 7.75V15.5L22 18.0833"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
