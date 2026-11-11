
type IconeSairProps = {
  size?: number;
  color?: string;
};

export default function IconeSair({
  size = 26,
  color = "#00579D",
}: IconeSairProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16.9395 17.9986L22.2332 12.7049L16.9395 7.41113"
        stroke={color}
        strokeWidth="2.541"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M22.2343 12.7051H9.5293"
        stroke={color}
        strokeWidth="2.541"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M9.52828 22.2333H5.29328C4.73169 22.2333 4.19309 22.0102 3.79598 21.6131C3.39887 21.216 3.17578 20.6774 3.17578 20.1158V5.29328C3.17578 4.73169 3.39887 4.19309 3.79598 3.79598C4.19309 3.39887 4.73169 3.17578 5.29328 3.17578H9.52828"
        stroke={color}
        strokeWidth="2.541"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
