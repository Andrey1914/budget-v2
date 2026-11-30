import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const AdvantagesBanner = styled(Box)(({ theme }) => {
  const isDark = theme.palette.mode === "dark";

  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    width: "100%",
    gap: theme.spacing(3),

    backgroundColor: isDark ? theme.palette.background.paper : "transparent",
    transition: theme.transitions.create("background-color"),

    // Mobile: pt=40px, px=16px, pb=40px
    padding: `${theme.spacing(8)} ${theme.spacing(4)}`,

    // Tablet: pt=40px, px=24px, pb=40px
    [theme.breakpoints.up("sm")]: {
      padding: `${theme.spacing(8)} ${theme.spacing(6)}`,
      gap: theme.spacing(3),
    },

    // Desktop: pt=72px, px=64px, pb=72px
    [theme.breakpoints.up("lg")]: {
      padding: `72px ${theme.spacing(10)}`,
      gap: theme.spacing(3),
    },
  };
});

export const AdvantagesBannerTitle = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightRegular,
  lineHeight: 1.28,
  color: theme.palette.text.primary,
  textAlign: "left",
  width: "100%",
  maxWidth: "863px",

  // Mobile: 22px
  fontSize: `${theme.typography.fontSizes[6]}px`,

  // Tablet: 26px
  [theme.breakpoints.up("sm")]: {
    fontSize: `${theme.typography.fontSizes[8]}px`,
  },

  // Desktop: 36px
  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[10]}px`,
  },
}));

export const AdvantagesBannerDescription = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightRegular,
  lineHeight: 1.5,
  color: theme.palette.text.secondary,
  textAlign: "left",
  width: "100%",
  maxWidth: "1072px",

  // Mobile: 16px
  fontSize: `${theme.typography.fontSizes[3]}px`,

  // Tablet: 18px
  [theme.breakpoints.up("sm")]: {
    fontSize: `${theme.typography.fontSizes[4]}px`,
  },

  // Desktop: 24px
  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[7]}px`,
  },
}));
