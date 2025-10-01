import { useState } from "react";

function ThemeSwitcher() {
  const [theme, setTheme] = useState("light");

  return (
    <div 
      style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        padding: "20px",
        borderRadius: "8px"
      }}
    >
      <p>Текущая тема: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Переключить тему
      </button>
    </div>
  );
}

export default ThemeSwitcher;
