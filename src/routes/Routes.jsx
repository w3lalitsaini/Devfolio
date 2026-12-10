import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../layout/Layout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import Service  from "../pages/Service";
import Pricing from "../pages/Pricing";
import Contact from "../pages/Contact";
import AuthPage from "../pages/AuthPage";
import Dashboard from "../pages/Dashboard";
import Account from "../pages/Account";
import AuthFlow from "../pages/AuthFlow";
import PublicPortfolio from "../pages/PublicPortfolio";
import Admin from "../pages/Admin";
import TemplatesPage from "../templates";
import TemplateEditPage from "../templates/[id]";
import About from "../pages/About";
import { PolicyPage } from "../pages/Policies";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/templates",
        element: <TemplatesPage />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      { path: "/admin", element: <Admin /> },
      {
        path: "/account",
        element: <Account />,
      },
      {
        path: "/create/:id",
        element: <TemplateEditPage />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      { path: "/about", element: <About /> },
      { path: "/privacy", element: <PolicyPage page="privacy" /> },
      { path: "/terms", element: <PolicyPage page="terms" /> },
      { path: "/cookies", element: <PolicyPage page="cookies" /> },
      { path: "/faq", element: <PolicyPage page="faq" /> },
    ],
  },
  { path: "/p/:slug", element: <PublicPortfolio /> },
  {
    path: "/signup",
    element: <AuthPage mode="signup" />,
  },
  {
    path: "/signin",
    element: <AuthPage mode="signin" />,
  },
  { path: "/verify-email", element: <AuthFlow mode="verify" /> },
  { path: "/forgot-password", element: <AuthFlow mode="forgot" /> },
  { path: "/reset-password", element: <AuthFlow mode="reset" /> },
]);

const Routes = () => {
  return <RouterProvider router={router} />;
};

export default Routes;
