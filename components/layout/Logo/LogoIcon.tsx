"use client";

import React from "react";
import { useTheme } from "@mui/material/styles";

interface LogoIconProps {
  size?: number | string;
}

export const LogoIcon: React.FC<LogoIconProps> = ({ size = "100%" }) => {
  const theme = useTheme();

  const axisColor =
    theme.palette.mode === "light"
      ? theme.palette.common.black
      : theme.palette.text.primary;

  const greenColor = theme.palette.success.main;
  const redColor = theme.palette.error.main;
  const gridColor = theme.palette.text.secondary;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <line
        x1="5"
        y1="11"
        x2="28"
        y2="11"
        stroke={gridColor}
        strokeOpacity="0.15"
        strokeDasharray="2 2"
        strokeWidth="1"
      />
      <line
        x1="5"
        y1="18"
        x2="28"
        y2="18"
        stroke={gridColor}
        strokeOpacity="0.15"
        strokeDasharray="2 2"
        strokeWidth="1"
      />

      <path
        d="M 5 4 L 5 26 L 29 26"
        stroke={axisColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 3 6.5 L 5 4 L 7 6.5"
        stroke={axisColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 26.5 24 L 29 26 L 26.5 28"
        stroke={axisColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M 6 10 C 12 10, 14 20, 19 17 C 22 15, 24 21, 27 22"
        stroke={redColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="22" r="2.8" fill={redColor} />

      <path
        d="M 6 22 C 12 22, 14 13, 19 14 C 22 15, 24 7, 27 6"
        stroke={greenColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="6" r="3" fill={greenColor} />
    </svg>
  );
};
