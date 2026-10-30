
type IconeSolicitacoesProps = {
  size?: number;
  color?: string;
};

export default function IconeSolicitacoes({
  size = 24,
  color = "#999999",
}: IconeSolicitacoesProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />

      <polyline points="14 2 14 8 20 8" />

      <circle cx="12" cy="13" r="2.5" />

      <path d="M8 18c0-2 2-3 4-3s4 1 4 3" />
    </svg>
  );
}
