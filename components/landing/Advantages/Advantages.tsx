"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  AdvantagesBanner,
  AdvantagesBannerTitle,
  AdvantagesBannerDescription,
} from "./styles";

export const Advantages: React.FC = () => {
  const t = useTranslations("landing.advantages");

  return (
    <AdvantagesBanner>
      <AdvantagesBannerTitle variant="h2">{t("title")}</AdvantagesBannerTitle>
      <AdvantagesBannerDescription variant="body1">
        {t("description")}
      </AdvantagesBannerDescription>
    </AdvantagesBanner>
  );
};
