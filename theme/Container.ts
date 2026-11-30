import { Box, styled } from "@mui/material";

export const MainContainer = styled(Box)(({ theme }) => ({
  width: "100%",

  margin: "0 auto",
  maxWidth: 1280,
  [theme.breakpoints.down("sm")]: {},
}));
