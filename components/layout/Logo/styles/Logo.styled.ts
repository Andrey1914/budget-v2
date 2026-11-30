import Typography, { TypographyProps } from "@mui/material/Typography";

import { styled, Box } from "@mui/material";

export const LogoWrapper = styled("div")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(2), // 8px
  textDecoration: "none",
  cursor: "pointer",
  userSelect: "none",
  padding: theme.spacing(1, 0), // 4px
}));

export const LogoIconBadge = styled(Box)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${
      isLight
        ? theme.palette.background.secondary
        : theme.palette.background.tertiary
    }`,
    borderRadius: theme.spacing(2), // 8px
    padding: theme.spacing(1), // 4px

    // mobile: spacing(7) = 32px
    width: theme.spacing(7),
    height: theme.spacing(7),

    boxShadow: isLight
      ? "0px 2px 8px rgba(0, 0, 0, 0.06)"
      : "0px 2px 10px rgba(0, 0, 0, 0.4)",
    transition: theme.transitions.create(["transform", "box-shadow"], {
      duration: theme.transitions.duration.shorter,
    }),

    "&:hover": {
      transform: "translateY(-1px)",
      boxShadow: isLight
        ? "0px 4px 12px rgba(0, 0, 0, 0.1)"
        : "0px 4px 14px rgba(0, 0, 0, 0.6)",
    },

    // Tablet: spacing(8) = 40px
    [theme.breakpoints.up("sm")]: {
      width: theme.spacing(8),
      height: theme.spacing(8),
      padding: theme.spacing(1.5),
    },

    // Desktop: spacing(9) = 48px
    [theme.breakpoints.up("lg")]: {
      width: theme.spacing(9),
      height: theme.spacing(9),
      borderRadius: theme.spacing(3), // 12px
      padding: theme.spacing(2), // 8px
    },
  };
});

export const LogoTextWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  gap: theme.spacing(1), // 4px
}));

export const LogoPrimaryText = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontFamily: theme.typography.fontFamily,
    fontWeight: theme.typography.fontWeightBold,
    fontSize: `${theme.typography.fontSizes[4]}px`, // 18px
    lineHeight: 1.1,
    color: theme.palette.text.primary,

    [theme.breakpoints.up("sm")]: {
      fontSize: `${theme.typography.fontSizes[5]}px`, // 20px
    },

    [theme.breakpoints.up("lg")]: {
      fontSize: `${theme.typography.fontSizes[6]}px`, // 22px
    },
  }),
);

export const LogoAccentText = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontFamily: theme.typography.fontFamily,
    fontWeight: theme.typography.fontWeightMedium,
    fontSize: `${theme.typography.fontSizes[4]}px`, // 18px
    lineHeight: 1.1,
    color: theme.palette.primary.main,

    [theme.breakpoints.up("sm")]: {
      fontSize: `${theme.typography.fontSizes[5]}px`, // 20px
    },

    [theme.breakpoints.up("lg")]: {
      fontSize: `${theme.typography.fontSizes[6]}px`, // 22px
    },
  }),
);
