import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { MotionConfig } from "framer-motion";
import { AuthProvider } from "./admin/context/AuthContext";
import { PageLoadProvider } from "./context/PageLoadContext";
import App from "./App.jsx";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <PageLoadProvider>
            <MotionConfig reducedMotion="user">
              <App />
            </MotionConfig>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: { fontSize: "14px" },
              }}
            />
          </PageLoadProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
