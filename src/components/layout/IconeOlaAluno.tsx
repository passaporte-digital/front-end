
type IconeOlaAlunoProps = {
  size?: number;
  color?: string;
};

export default function IconeOlaAluno({
  size = 37,
  color = "#00579D",
}: IconeOlaAlunoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 37 39"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.416 3.25V16.25L20.041 11.375L24.666 16.25V3.25"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.16602 31.6875V7.3125C6.16602 6.23506 6.57208 5.20175 7.29487 4.43988C8.01767 3.67801 8.99799 3.25 10.0202 3.25H29.291C29.6999 3.25 30.092 3.4212 30.3811 3.72595C30.6703 4.0307 30.8327 4.44402 30.8327 4.875V34.125C30.8327 34.556 30.6703 34.9693 30.3811 35.274C30.092 35.5788 29.6999 35.75 29.291 35.75H10.0202C8.99799 35.75 8.01767 35.322 7.29487 34.5601C6.57208 33.7983 6.16602 32.7649 6.16602 31.6875ZM6.16602 31.6875C6.16602 30.6101 6.57208 29.5767 7.29487 28.8149C8.01767 28.053 8.99799 27.625 10.0202 27.625H30.8327"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
