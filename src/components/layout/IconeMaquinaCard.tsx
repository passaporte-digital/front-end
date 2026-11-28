
interface IconeMaquinaCardProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  strokeWidth?: number;
  backgroundColor?: string;
}

export default function IconeMaquinaCard({
  width = 180,
  height = 175,
  color = "#0060B6",
  strokeWidth = 14,
  backgroundColor = "#FFFFFF",
}: IconeMaquinaCardProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 175"
      width={width}
      height={height}
      fill="none"
    >
      <g
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Caixa superior central */}
        <rect x="63" y="13" width="54" height="47" />

        {/* Linha horizontal interna */}
        <line
          x1="63"
          y1="32"
          x2="117"
          y2="32"
          strokeWidth={strokeWidth * (10 / 14)}
        />

        {/* Semicírculo interno */}
        <path
          d="M 81 36 A 9 9 0 0 0 99 36 Z"
          fill={color}
          stroke="none"
        />

        {/* Corpo principal */}
        <path d="M 13 31 L 31 31 L 38 60 L 167 60 L 167 92 L 13 92 Z" />

        {/* Base retangular inferior */}
        <rect x="38" y="92" width="104" height="63" />

        {/* Círculo vazado esquerdo */}
        <circle
          cx="48"
          cy="92"
          r="17"
          fill={backgroundColor}
          stroke={color}
          strokeWidth={strokeWidth}
        />

        {/* Círculo vazado central */}
        <circle
          cx="88"
          cy="124"
          r="14"
          fill={backgroundColor}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      </g>
    </svg>
  );
}
