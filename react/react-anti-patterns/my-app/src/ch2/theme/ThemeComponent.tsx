import React from "react";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeComponent = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("ThemeComponent must be used within a ThemeProvider");
  }
  const { theme } = context;
  return <div className={`theme-${theme}`}>Current Theme: {theme}</div>;
};

export default ThemeComponent;
