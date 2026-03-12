import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { initHomepageBehavior } from "./homepageEffects.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

setTimeout(() => {
  initHomepageBehavior();
}, 0);
