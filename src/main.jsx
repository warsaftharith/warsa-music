
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Register PWA Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(
        `${import.meta.env.BASE_URL}service-worker.js`,
        {
          scope: import.meta.env.BASE_URL,
        }
      )
      .then((registration) => {
        console.log(
          "Warsa Music PWA berhasil didaftarkan:",
          registration.scope
        );
      })
      .catch((error) => {
        console.error(
          "Warsa Music PWA gagal didaftarkan:",
          error
        );
      });
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
