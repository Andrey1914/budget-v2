import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";

export const PrimaryButton = styled(Button)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    borderRadius: "4px",
    textTransform: "uppercase",
    fontFamily: '"IBM Plex Sans", "Roboto", sans-serif',
    fontWeight: 300,
    fontSize: "26px",
    lineHeight: "28px",
    letterSpacing: "0px",
    whiteSpace: "nowrap",
    padding: "16px 56px",
    transition: theme.transitions.create([
      "background-color",
      "box-shadow",
      "transform",
    ]),

    backgroundColor: isLight ? "#26793B" : "#30D158",
    color: isLight ? "#F1F1F1" : "#1E1E1E",
    boxShadow: isLight
      ? "0px 7px 21px 0px rgba(37, 44, 97, 0.20), 0px 3px 8px 0px rgba(136, 144, 194, 0.25)"
      : "0px 7px 21px 0px rgba(0, 59, 16, 0.35), 0px 3px 8px 0px rgba(255, 255, 255, 0.10)",

    "&:hover": {
      backgroundColor: isLight ? "#1E612F" : "#28B84D",
      boxShadow: isLight
        ? "0px 9px 24px rgba(37, 44, 97, 0.28)"
        : "0px 9px 24px rgba(0, 59, 16, 0.45)",
    },
    "&:active": {
      transform: "translateY(1px)",
    },
    "&:disabled": {
      backgroundColor: isLight ? "#E0E0E0" : "rgba(255, 255, 255, 0.12)",
      color: theme.palette.text.disabled,
    },

    // mobile (xs < 600px)
    [theme.breakpoints.down("sm")]: {
      padding: "10px 42px",
      fontSize: "22px",
      lineHeight: "26px",
      width: "100%",
      maxWidth: "245px",
    },
  };
});

export const SharpButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  borderRadius: "0px",
  textTransform: "none",
  fontFamily: '"Roboto", sans-serif',
  fontWeight: 500,
  padding: "8px 16px",
  fontSize: "14px",
  transition: theme.transitions.create(["background-color"]),

  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

export const GoogleButton = styled(Button)(({ theme }) => {
  const isLight = theme.palette.mode === "light";

  return {
    backgroundColor: isLight ? "#F6F6F6" : "#2A2A2A",
    color: isLight ? "#1E1E1E" : "#F1F1F1",
    border: isLight
      ? "1px solid rgba(0, 59, 16, 0.10)"
      : "1px solid rgba(255, 255, 255, 0.15)",
    borderRadius: "4px",
    textTransform: "none",
    fontFamily: '"Roboto", sans-serif',
    fontWeight: 400,
    fontSize: "20px",
    lineHeight: "20px",
    padding: "16px 56px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    boxShadow: isLight
      ? "0px 3px 8px 0px rgba(136, 144, 194, 0.25), 0px 7px 21px 0px rgba(37, 44, 97, 0.20)"
      : "0px 4px 12px rgba(0, 0, 0, 0.3)",
    transition: theme.transitions.create([
      "background-color",
      "box-shadow",
      "transform",
    ]),

    "&:hover": {
      backgroundColor: isLight ? "#EAEAEA" : "#383838",
    },
    "&:active": {
      transform: "translateY(1px)",
    },
  };
});
