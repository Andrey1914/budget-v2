"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { AdvantageItem } from "./types";
import { IconButton } from "@mui/material";
import {
  ArrowBackIosRounded,
  ArrowForwardIosRounded,
} from "@mui/icons-material";

import {
  CarouselSectionWrapper,
  CarouselContentWrapper,
  SlideContentWrapper,
  SlideTitle,
  SlideText,
  PaginationWrapper,
  PaginationText,
  CarouselImageWrapper,
  StyledImageElement,
} from "./styles";

const FADE_DURATION = 300;

export const AdvantagesCarousel: React.FC = () => {
  const t = useTranslations("landing.advantages");
  const items = t.raw("items") as AdvantageItem[];

  const [displayIndex, setDisplayIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const isFadingRef = useRef(false);

  const goTo = useCallback((nextIndex: number) => {
    if (isFadingRef.current) return;
    isFadingRef.current = true;
    setFading(true);

    setTimeout(() => {
      setDisplayIndex(nextIndex);
      setFading(false);
      isFadingRef.current = false;
    }, FADE_DURATION);
  }, []);

  const handlePrev = useCallback(() => {
    goTo(displayIndex === 0 ? items.length - 1 : displayIndex - 1);
  }, [displayIndex, items.length, goTo]);

  const handleNext = useCallback(() => {
    goTo(displayIndex === items.length - 1 ? 0 : displayIndex + 1);
  }, [displayIndex, items.length, goTo]);

  useEffect(() => {
    if (!items || items.length <= 1) return;
    const interval = setInterval(() => {
      setDisplayIndex((prev) => {
        const next = prev === items.length - 1 ? 0 : prev + 1;
        isFadingRef.current = true;
        setFading(true);
        setTimeout(() => {
          setDisplayIndex(next);
          setFading(false);
          isFadingRef.current = false;
        }, FADE_DURATION);
        return prev;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [items]);

  const currentItem = items[displayIndex] ?? items[0];

  return (
    <CarouselSectionWrapper suppressHydrationWarning>
      <CarouselContentWrapper>
        <SlideContentWrapper fading={fading}>
          <SlideTitle variant="h3">{currentItem.title}</SlideTitle>
          <SlideText variant="body1">{currentItem.text}</SlideText>
        </SlideContentWrapper>

        <PaginationWrapper>
          <IconButton
            size="small"
            onClick={handlePrev}
            aria-label="Previous slide"
            sx={{ p: 0.5, color: "inherit" }}
            suppressHydrationWarning
          >
            <ArrowBackIosRounded
              sx={{ fontSize: { xs: 16, sm: 18, lg: 20 } }}
            />
          </IconButton>

          <PaginationText>
            {displayIndex + 1}/{items.length}
          </PaginationText>

          <IconButton
            size="small"
            onClick={handleNext}
            aria-label="Next slide"
            sx={{ p: 0.5, color: "inherit" }}
            suppressHydrationWarning
          >
            <ArrowForwardIosRounded
              sx={{ fontSize: { xs: 16, sm: 18, lg: 20 } }}
            />
          </IconButton>
        </PaginationWrapper>
      </CarouselContentWrapper>

      <CarouselImageWrapper>
        <StyledImageElement
          src="/hand-with-money.png"
          alt="Advantages illustration"
        />
      </CarouselImageWrapper>
    </CarouselSectionWrapper>
  );
};
