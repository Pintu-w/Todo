import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Authprovider } from "./Context/Authprovider";
import "antd/dist/reset.css";
import { BrowserRouter } from "react-router";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Authprovider>
      <App />
      <Toaster toastOptions={{ duration: 2000 }} />
    </Authprovider>
  </BrowserRouter>
);
