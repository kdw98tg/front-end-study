import React from "react";
import { ThemeProvider } from "./ThemeProvider";
import ThemeComponent from "./ThemeComponent";  

export const App = () => {
  return (
    <ThemeProvider>
      <div>Hello World</div>
      <ThemeComponent />
    </ThemeProvider>
  );
};