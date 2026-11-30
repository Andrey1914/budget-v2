import { styled } from "@mui/material/styles";
import { Box, Paper, Typography } from "@mui/material";
import { darkTheme } from "@/theme/theme";

export const FeaturesOverlay = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  width: "100%",
  background: theme.palette.gradients.features,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",

  padding: `${theme.spacing(8)} ${theme.spacing(4)}`,

  [theme.breakpoints.up("sm")]: {
    padding: `42px ${theme.spacing(6)}`,
  },

  [theme.breakpoints.up("lg")]: {
    padding: `72px ${theme.spacing(10)}`,
  },
}));

export const FeaturesGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr",
  width: "100%",
  marginLeft: "auto",

  gap: theme.spacing(3),

  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(3),
    maxWidth: "420px",
  },

  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: theme.spacing(4),
    maxWidth: "720px",
  },
}));

export const FeatureCard = styled(Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  backgroundColor: darkTheme.palette.background.tertiary,
  color: darkTheme.palette.text.primary,
  borderRadius: theme.shape.borderRadius,

  // Mobile / Tablet / Desktop: y = 8px (spacing(2)), x = 16px (spacing(4))
  padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
  gap: theme.spacing(1),
}));

export const FeatureCardTitle = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightMedium,
  fontSize: `${theme.typography.fontSizes[4]}px`, // 18px
  lineHeight: 1.35,
  color: "inherit",

  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[5]}px`, // 20px
  },
}));

export const FeatureCardDescription = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightLight,
  fontSize: `${theme.typography.fontSizes[2]}px`, // 14px
  lineHeight: 1.5,
  color: "inherit",

  [theme.breakpoints.up("lg")]: {
    fontSize: `${theme.typography.fontSizes[3]}px`, // 16px
  },
}));
