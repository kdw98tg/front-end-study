import React from "react";

export type Theme = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

//undefined도 같이 선언하는 이유는 나중에 빼먹었는지 체크하기 위해서임
export const ThemeContext = React.createContext<Theme>({
  theme: "light",
  toggleTheme: () => {},
});
