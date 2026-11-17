type IconeSolicitacoesProps = {
  size?: number;
  color?: string;
};

export default function IconeMinhasSolicitacoes({
  size = 14,
  color = "currentColor",
}: IconeSolicitacoesProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 1.75h5.25L13 5.5v8.75H4z" />
      <path d="M9 1.75V5.5h4M6 8h5M6 10.5h5" />
    </svg>
  );
}
