import { styled, Container } from "@mui/material";

export const StyledHeader = styled("header")(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    width: "100%",
    position: "sticky",
    top: 0,
    zIndex: theme.zIndex.appBar,
    backgroundColor: isLight ? "#ffffff" : theme.palette.background.default,
    borderBottom: `1px solid ${
      isLight ? "rgba(0, 59, 16, 0.12)" : "rgba(255, 255, 255, 0.08)"
    }`,
    transition: theme.transitions.create(["background-color", "border-color"]),

    height: "64px",
    display: "flex",
    alignItems: "center",

    [theme.breakpoints.up("sm")]: {
      height: "80px",
    },

    [theme.breakpoints.up("lg")]: {
      height: "100px",
    },
  };
});

export const HeaderContainer = styled(Container)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: "1200px !important",
  paddingLeft: "16px",
  paddingRight: "16px",

  [theme.breakpoints.up("sm")]: {
    paddingLeft: "24px",
    paddingRight: "24px",
  },

  [theme.breakpoints.up("lg")]: {
    paddingLeft: "60px",
    paddingRight: "60px",
  },
}));
