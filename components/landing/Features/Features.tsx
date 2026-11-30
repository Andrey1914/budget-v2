// "use client";

import React from "react";
import { Parallax } from "react-parallax";
import financeAnalysis from "../../../public/features-bg.jpg";
import { useTranslations } from "next-intl";
import { FeatureItem } from "./types";

import {
  FeaturesOverlay,
  FeaturesGrid,
  FeatureCard,
  FeatureCardTitle,
  FeatureCardDescription,
} from "./styles";

export const Features: React.FC = () => {
  const t = useTranslations("landing.features");
  const features = t.raw("items") as FeatureItem[];
  return (
    <Parallax
      bgImage={financeAnalysis.src}
      bgImageAlt="Financial Analysis Background"
      strength={300}
      bgImageStyle={{ objectFit: "cover" }}
    >
      <FeaturesOverlay>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index} elevation={4}>
              <FeatureCardTitle variant="h6">{feature.title}</FeatureCardTitle>
              <FeatureCardDescription>
                {feature.description}
              </FeatureCardDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesOverlay>
    </Parallax>
  );
};
