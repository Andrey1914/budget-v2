"use client";

import React, { useEffect, useState } from "react";
import { Box, Switch } from "@mui/material";
import { SwitcherProps } from "@/interfaces";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export const ThemeSwitcher: React.FC<SwitcherProps> = ({
  toggleTheme,
  isDarkMode,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Box sx={{ width: 68, height: 38 }} />;
  }

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        userSelect: "none",
      }}
    >
      <Switch
        checked={isDarkMode}
        onChange={toggleTheme}
        color="primary"
        size="small"
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 24,
          height: 24,
        }}
      >
        {isDarkMode ? (
          <WbSunnyIcon sx={{ fontSize: 20, color: "#fcfcfc" }} />
        ) : (
          <DarkModeIcon sx={{ fontSize: 20, color: "#8d8d8d" }} />
        )}
      </Box>
    </Box>
  );
};
