import { styled, Box, Container, Typography } from "@mui/material";
import hero from "@/public/hero.jpg";

export const HeroSection = styled("section")(({ theme }) => {
  const isDark = theme.palette.mode === "dark";

  return {
    position: "relative",
    backgroundImage: isDark
      ? `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${hero.src})`
      : `url(${hero.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    minHeight: "546px",
    padding: "24px 16px",

    // tablet (sm: 600px - 1199px)
    [theme.breakpoints.up("sm")]: {
      minHeight: "546px",
      padding: "32px 24px",
    },

    // desktop (lg: 1200px+)
    [theme.breakpoints.up("lg")]: {
      minHeight: "640px",
      padding: "72px 64px",
    },
  };
});

export const HeroContainer = styled(Container)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  padding: 0,
}));

export const HeroBackdrop = styled(Box)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    position: "relative",
    width: "100%",
    maxWidth: "1024px",
    minHeight: "440px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: isLight
      ? "rgba(215, 215, 215, 0.24)"
      : "rgba(30, 30, 30, 0.55)",
    backdropFilter: "blur(4px)",
    borderRadius: "4px",
    boxShadow: isLight
      ? "0px 2px 6px 0px rgba(0, 0, 0, 0.12)"
      : "0px 4px 16px 0px rgba(0, 0, 0, 0.40)",
    padding: "20px 12px",

    // tablet (sm)
    [theme.breakpoints.up("sm")]: {
      padding: "24px 32px",
      minHeight: "460px",
      justifyContent: "center",
      gap: "48px",
    },

    // desktop (lg)
    [theme.breakpoints.up("lg")]: {
      padding: "36px 72px 48px 72px",
      height: "496px",
      justifyContent: "space-between",
      gap: "40px",
    },
  };
});

export const HeroTextWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  width: "100%",
  gap: "20px",

  [theme.breakpoints.up("sm")]: {
    gap: "28px",
  },
  [theme.breakpoints.up("lg")]: {
    gap: "32px",
  },
}));

export const HeroTitle = styled(Typography)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    fontFamily: '"Source Sans Pro", "Roboto", sans-serif',
    fontWeight: 700,
    fontSize: "34px",
    lineHeight: "40px",
    color: isLight ? "#1E1E1E" : "#F1F1F1",
    textAlign: "center",
    letterSpacing: "0px",

    // tablet (sm)
    [theme.breakpoints.up("sm")]: {
      fontSize: "39px",
      lineHeight: "48px",
    },

    // desktop (lg)
    [theme.breakpoints.up("lg")]: {
      fontSize: "56px",
      lineHeight: "64px",
    },
  };
});

export const HeroSubTitle = styled(Typography)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    fontFamily: '"Roboto", sans-serif',
    fontWeight: 500,
    fontSize: "24px",
    lineHeight: "30px",
    color: isLight ? "#1E1E1E" : "#D5D5D5",
    textAlign: "center",

    // tablet (sm)
    [theme.breakpoints.up("sm")]: {
      fontSize: "26px",
      lineHeight: "32px",
    },

    // desktop (lg)
    [theme.breakpoints.up("lg")]: {
      fontWeight: 400,
      fontSize: "36px",
      lineHeight: "46px",
    },
  };
});
