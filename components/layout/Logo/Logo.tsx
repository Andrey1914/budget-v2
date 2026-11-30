"use client";

import React from "react";
import {
  LogoWrapper,
  LogoIconBadge,
  LogoTextWrapper,
  LogoPrimaryText,
  LogoAccentText,
} from "./styles";
import { LogoIcon } from "./LogoIcon";
import { LogoProps } from "./types";

export const Logo: React.FC<LogoProps> = ({
  text = "My Finance",
  showText = true,
}) => {
  const cleanText = text.replace(/-+/g, " ").trim();
  const parts = cleanText.split(" ");
  const firstWord = parts[0] || "My";
  const secondWord = parts.slice(1).join(" ") || "Finance";

  return (
    <LogoWrapper>
      <LogoIconBadge>
        <LogoIcon />
      </LogoIconBadge>

      {showText && (
        <LogoTextWrapper>
          <LogoPrimaryText component="span">{firstWord}</LogoPrimaryText>
          <LogoAccentText component="span">{secondWord}</LogoAccentText>
        </LogoTextWrapper>
      )}
    </LogoWrapper>
  );
};
