"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { SwitcherProps } from "@/interfaces";
import { Navbar, Logo } from "@/components/layout";

import { StyledHeader, HeaderContainer } from "./styles";

export const Header: React.FC<SwitcherProps> = ({
  toggleTheme,
  isDarkMode,
}) => {
  const { data: session } = useSession();

  return (
    <StyledHeader>
      <HeaderContainer>
        <Link
          href={session ? "/dashboard" : "/landing"}
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <Logo text="My-Finance" />
        </Link>
        <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      </HeaderContainer>
    </StyledHeader>
  );
};
