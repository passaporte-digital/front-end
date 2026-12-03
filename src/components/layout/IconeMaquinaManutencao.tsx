
type IconeMaquinaManutencaoProps = {
  size?: number;
  width?: number | string;
  height?: number | string;
  color?: string;
  backgroundColor?: string;
};

export default function IconeMaquinaManutencao({
  size = 33,
  width,
  height,
  color = "#EDD520",
  backgroundColor = "transparent",
}: IconeMaquinaManutencaoProps) {
  return (
    <svg
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 33 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ backgroundColor, borderRadius: 7 }}
    >
      <path
        d="M20.2131 8.13706C19.9612 8.37851 19.8201 8.70313 19.8201 9.04123C19.8201 9.37932 19.9612 9.70394 20.2131 9.94539L22.4131 12.0121C22.6702 12.2487 23.0157 12.3813 23.3756 12.3813C23.7356 12.3813 24.0811 12.2487 24.3381 12.0121L28.6089 8.00144C29.0489 7.58552 29.7955 7.71727 29.9605 8.28302C30.376 9.7024 30.3525 11.2036 29.8928 12.6109C29.4332 14.0182 28.5564 15.2734 27.365 16.2297C26.1737 17.1859 24.7171 17.8037 23.1656 18.0106C21.6142 18.2176 20.032 18.0052 18.6044 17.3983L7.72814 27.6154C7.18113 28.1291 6.4393 28.4176 5.66584 28.4175C4.89238 28.4174 4.15066 28.1286 3.60383 27.6147C3.057 27.1009 2.74987 26.404 2.75 25.6774C2.75013 24.9509 3.05751 24.2541 3.60452 23.7404L14.4808 13.5233C13.8347 12.1822 13.6086 10.696 13.8289 9.23853C14.0492 7.7811 14.7069 6.41275 15.7248 5.2936C16.7428 4.17446 18.079 3.3508 19.5771 2.91902C21.0752 2.48723 22.6732 2.46518 24.1841 2.85543C24.7864 3.01043 24.9266 3.71052 24.4853 4.12643L20.2131 8.13706Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
