
type IconeMaquinasParadasProps = {
  width?: number | string;
  height?: number | string;
  color?: string;
  backgroundColor?: string;
};

export default function IconeMaquinasParadas({
  width = 31,
  height = 33,
  color = "#FF4040",
  backgroundColor = "transparent",
}: IconeMaquinasParadasProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 31 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ backgroundColor, borderRadius: 7 }}
    >
      <path
        d="M28.0684 24.7496L17.735 5.49958C17.5097 5.07636 17.183 4.72433 16.7882 4.47942C16.3933 4.23451 15.9445 4.10547 15.4875 4.10547C15.0306 4.10547 14.5818 4.23451 14.1869 4.47942C13.7921 4.72433 13.4654 5.07636 13.24 5.49958L2.90671 24.7496C2.67896 25.1694 2.55954 25.6459 2.56055 26.1308C2.56156 26.6156 2.68296 27.0915 2.91245 27.5103C3.14194 27.9291 3.47136 28.2759 3.86731 28.5155C4.26327 28.755 4.71169 28.8789 5.16713 28.8746H25.8338C26.287 28.8741 26.7322 28.7467 27.1245 28.5051C27.5169 28.2635 27.8426 27.9163 28.069 27.4984C28.2955 27.0804 28.4146 26.6064 28.4145 26.1239C28.4144 25.6414 28.295 25.1674 28.0684 24.7496Z"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M15.5 12.375V17.875"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M15.5 23.375H15.5117"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
