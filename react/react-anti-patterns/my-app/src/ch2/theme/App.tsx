import React from "react";
import { ThemeProvider } from "./ThemeProvider";

export const App = () => {
  return (
    <ThemeProvider>
      <div>Hello World</div>
    </ThemeProvider>
  );
};