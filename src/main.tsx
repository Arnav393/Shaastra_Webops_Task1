import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx"; //"app" should be capitalized to "App" to match the import statement.
import { BrowserRouter } from "react-router-dom";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      {/*"app" should be capitalized to "App" to match the import statement. */}
    </BrowserRouter>
  </StrictMode>,
);
