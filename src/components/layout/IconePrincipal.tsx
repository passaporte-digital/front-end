import { useId } from "react";

type IconePrincipalProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
};

export default function IconePrincipal({
  size = 26,
  width,
  height,
  color = "currentColor",
}: IconePrincipalProps) {
  const id = useId().replace(/:/g, "");
  const filterId = `filterPrincipal-${id}`;

  return (
    <svg
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", flex: "0 0 auto" }}
    >
      <g filter={`url(#${filterId})`}>
        <path
          d="M2.08333 1H7.5C8.09831 1 8.58333 1.48502 8.58333 2.08333V9.66667C8.58333 10.265 8.09831 10.75 7.5 10.75H2.08333C1.48502 10.75 1 10.265 1 9.66667V2.08333C1 1.48502 1.48502 1 2.08333 1Z"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.9993 1H19.416C20.0143 1 20.4993 1.48502 20.4993 2.08333V5.33333C20.4993 5.93164 20.0143 6.41667 19.416 6.41667H13.9993C13.401 6.41667 12.916 5.93164 12.916 5.33333V2.08333C12.916 1.48502 13.401 1 13.9993 1Z"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.9993 10.75H19.416C20.0143 10.75 20.4993 11.235 20.4993 11.8333V19.4167C20.4993 20.015 20.0143 20.5 19.416 20.5H13.9993C13.401 20.5 12.916 20.015 12.916 19.4167V11.8333C12.916 11.235 13.401 10.75 13.9993 10.75Z"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2.08333 15.082H7.5C8.09831 15.082 8.58333 15.5671 8.58333 16.1654V19.4154C8.58333 20.0137 8.09831 20.4987 7.5 20.4987H2.08333C1.48502 20.4987 1 20.0137 1 19.4154V16.1654C1 15.5671 1.48502 15.082 2.08333 15.082Z"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <filter
          id={filterId}
          x="0"
          y="0"
          width="25.5"
          height="25.5"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="2" dy="2" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
}
