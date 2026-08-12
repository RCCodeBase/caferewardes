import { createRoot } from "react-dom/client";
// import { registerSW } from "virtual:pwa-register";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

// registerSW({ immediate: true });

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
