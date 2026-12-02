import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* ÉTAPE 5 : entourer <App /> avec <FavorisProvider> */}
      <App />
    </BrowserRouter>
  </StrictMode>,
);
