import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const CarouselSectionWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  backgroundColor: "transparent",

  // Mobile: pt=40px, px=16px, pb=40px
  padding: `${theme.spacing(8)} ${theme.spacing(4)}`,
  gap: theme.spacing(8),

  // Tablet: pt=40px, px=24px, pb=24px — flex-row
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: `${theme.spacing(8)} ${theme.spacing(6)} ${theme.spacing(6)}`,
    gap: theme.spacing(6),
  },

  // Desktop: pt=72px, pl=64px, pb=40px, pr=0
  [theme.breakpoints.up("lg")]: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: `72px 0 ${theme.spacing(8)} ${theme.spacing(10)}`,
    gap: theme.spacing(10),
  },
}));

export const CarouselContentWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  flex: 1,

  [theme.breakpoints.up("sm")]: {},

  [theme.breakpoints.up("lg")]: {
    flexShrink: 0,
  },
}));

interface SlideContentWrapperProps {
  fading?: boolean;
}

export const SlideContentWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== "fading",
})<SlideContentWrapperProps>(({ theme, fading }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",

  minHeight: "200px",

  opacity: fading ? 0 : 1,
  transition: "opacity 0.3s ease-in-out",
}));

export const SlideTitle = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightMedium,
  lineHeight: 1.25,
  color: theme.palette.text.primary,
  textAlign: "center",
  width: "100%",
  marginBottom: theme.spacing(3),

  // Mobile & Tablet: 22px
  fontSize: `${theme.typography.fontSizes[6]}px`,

  // Desktop: 32px, Regular
  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[9]}px`,
    fontWeight: theme.typography.fontWeightRegular,
  },
}));

export const SlideText = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightRegular,
  lineHeight: 1.5,
  color: theme.palette.text.primary,
  textAlign: "left",

  // Mobile & Tablet: 16px
  fontSize: `${theme.typography.fontSizes[3]}px`,

  // Desktop: 22px
  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[6]}px`,
    maxWidth: "618px",
  },
}));

export const PaginationWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  opacity: 0.55,
  transition: theme.transitions.create("opacity", {
    duration: theme.transitions.duration.shorter,
  }),

  "&:hover": {
    opacity: 0.9,
  },
}));

export const PaginationText = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightRegular,
  color: theme.palette.text.primary,
  lineHeight: 1,
  userSelect: "none",
  minWidth: "32px",
  textAlign: "center",

  fontSize: `${theme.typography.fontSizes[1]}px`,

  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[3]}px`,
  },
}));

export const CarouselImageWrapper = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  // Mobile
  width: "100%",
  height: "228px",
  maxWidth: "280px",
  margin: "0 auto",

  // Tablet
  [theme.breakpoints.up("sm")]: {
    width: "293px",
    maxWidth: "none",
    margin: 0,
  },

  // Desktop
  [theme.breakpoints.up("lg")]: {
    width: "409px",
  },
}));

export const StyledImageElement = styled("img")(({ theme }) => ({
  display: "block",
  width: "100%",
  height: "auto",
  objectFit: "contain",
  maxWidth: "280px",
  margin: "0 auto",
  position: "absolute",
  right: 0,

  // Tablet
  [theme.breakpoints.up("sm")]: {
    width: "293px",
    maxWidth: "none",
    margin: 0,
  },

  // Desktop
  [theme.breakpoints.up("lg")]: {
    width: "409px",
  },
}));
