import './index.css'; // ✅ Tailwind main stylesheet
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ItemProvider } from "./context/ItemContext";
import { ThemeProvider } from "./theme/ThemeContext"; // ✅ ensure this exists
import "./styles/main.css"; // your existing custom styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <ItemProvider>
        <App />
      </ItemProvider>
    </ThemeProvider>
  </React.StrictMode>
);
