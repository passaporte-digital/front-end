
type IconeSelecionarMaquinaProps = {
  size?: number;
  color?: string;
};

export default function IconeSelecionarMaquina({
  size = 112,
  color = "#000000",
}: IconeSelecionarMaquinaProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 102"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M56 89.2497L35 35.3682"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M65.334 29.7499L73.5007 13.7401C73.8173 13.2837 74.3128 12.9541 74.8866 12.8183C75.4604 12.6825 76.0694 12.7508 76.59 13.0091L93.334 21.2711"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M93.334 38.2415L76.59 46.5035C76.0694 46.7619 75.4604 46.8301 74.8866 46.6943C74.3128 46.5586 73.8173 46.229 73.5006 45.7725L65.334 29.75H37.334"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.2676 89.25H62.9342"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.334 89.2503V37.1113"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37.3327 29.75C37.3327 34.4444 33.154 38.25 27.9993 38.25C22.8447 38.25 18.666 34.4444 18.666 29.75C18.666 25.0556 22.8447 21.25 27.9993 21.25C33.154 21.25 37.3327 25.0556 37.3327 29.75Z"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
