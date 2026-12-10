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
import TemplatesPage from "../templates";
import TemplateEditPage from "../templates/[id]";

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
    ],
  },
  {
    path: "/signup",
    element: <AuthPage mode="signup" />,
  },
  {
    path: "/signin",
    element: <AuthPage mode="signin" />,
  },
]);

const Routes = () => {
  return <RouterProvider router={router} />;
};

export default Routes;
