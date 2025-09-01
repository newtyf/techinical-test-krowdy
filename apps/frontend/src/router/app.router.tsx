import { createBrowserRouter, Navigate } from "react-router";
import { QuotationLayout } from "../quotation/layouts/QuotationLayout";
import { HomePage } from "../quotation/pages/HomePage";
import { AuthLayout } from "../auth/layouts/AuthLayout";
import { RegisterPage } from "../auth/pages/RegisterPage";
import { LoginPage } from "../auth/pages/LoginPage";
import { IndirectCostsPage } from "../quotation/pages/IndirectCostsPage";

export const appRouter = createBrowserRouter([
  // Main Routes
  {
    path: "/",
    element: <QuotationLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "prices",
        element: <HomePage />,
        children: [{}],
      },
      {
        path: "waste",
        element: <HomePage />,
        children: [{}],
      },

      {
        path: "indirect_costs",
        element: <IndirectCostsPage />,
        children: [{}],
      },
      {
        path: "clients",
        element: <HomePage />,
        children: [{}],
      },
            {
        path: "commissions",
        element: <HomePage />,
        children: [{}],
      },
    ],
  },
  // Auth routes
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to='/auth/login' />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
]);
