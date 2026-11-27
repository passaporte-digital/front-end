
interface IconeDocumentoProps {
  width?: number
  height?: number
  color?: string;
  strokeWidth?: number;
}

export default function IconeDocumento({
  width = 0,
  height = 0,
  color = "#0056b3",
  strokeWidth = 30,
}: IconeDocumentoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 500"
      width={width}
      height={height}
      fill="none"
    >
      <g
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Corpo principal do documento */}
        <path d="M 55 40 H 270 A 60 60 0 0 1 330 100 V 355" />

        <path d="M 55 40 V 355 A 55 55 0 0 0 110 410 H 345" />

        {/* Dobra inferior do documento */}
        <rect
          x="115"
          y="355"
          width="260"
          height="55"
          rx="27.5"
          ry="27.5"
        />

        {/* Linhas de texto */}
        <line x1="110" y1="108" x2="265" y2="108" />

        <line x1="110" y1="168" x2="265" y2="168" />

        <line x1="110" y1="228" x2="185" y2="228" />
      </g>
    </svg>
  );
}
