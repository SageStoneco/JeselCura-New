import { RouterProvider } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "./components/ui/sonner";
import { router } from "./routes";

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors />
      <Analytics />
    </>
  );
}
