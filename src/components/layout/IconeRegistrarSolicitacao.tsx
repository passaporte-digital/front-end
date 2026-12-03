type IconeAdicionarProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
};

export default function IconeRegistrarSolicitacao({
  size = 24,
  width,
  height,
  color = "currentColor",
}: IconeAdicionarProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 90 90"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", flex: "0 0 auto" }}
    >
      <path
        d="M86.5 41.5h-38v-38C48.5 1.567 46.933 0 45 0s-3.5 1.567-3.5 3.5v38h-38C1.567 41.5 0 43.067 0 45s1.567 3.5 3.5 3.5h38v38c0 1.933 1.567 3.5 3.5 3.5s3.5-1.567 3.5-3.5v-38h38c1.933 0 3.5-1.567 3.5-3.5s-1.567-3.5-3.5-3.5Z"
        fill={color}
      />
    </svg>
  );
}
