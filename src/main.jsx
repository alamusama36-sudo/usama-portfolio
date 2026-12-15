import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const navigation = performance.getEntriesByType("navigation")[0];
if (navigation && navigation.type === "reload") {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  document.documentElement.style.removeProperty("scroll-behavior");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
