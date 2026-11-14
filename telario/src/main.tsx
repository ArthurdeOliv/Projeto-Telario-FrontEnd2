import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import TitulosProvider from "./contextos/TitulosProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TitulosProvider>
      <App />
    </TitulosProvider>
  </StrictMode>,
);
