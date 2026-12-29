import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { NovaProvider } from "./context/NovaProvider";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <NovaProvider><App /></NovaProvider>
);
