import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import "./ThemeToggle.css";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="theme-toggle-container">
      <input
        type="checkbox"
        id="theme-toggle"
        className="theme-toggle-checkbox"
        checked={theme === "dark"}
        onChange={toggleTheme}
      />
      <label htmlFor="theme-toggle" className="theme-toggle-label">
        <span className="theme-toggle-icon">
          {theme === "dark" ? "🌙" : "☀️"}
        </span>
      </label>
    </div>
  );
}

export default ThemeToggle;
