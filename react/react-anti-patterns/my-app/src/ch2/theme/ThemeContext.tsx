import React from "react";

export type ThemeContextType = {
  theme: "light" | "dark";
};

export const ThemeContext = React.createContext<ThemeContextType | undefined>(
  undefined,
);
