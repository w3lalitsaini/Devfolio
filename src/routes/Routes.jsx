import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '../layout/Layout';
import ErrorPage from '../pages/ErrorPage';
import Home from '../pages/Home';
import Service from '../pages/Service';
import Contact from '../pages/Contact';
import AuthPage from '../pages/AuthPage';
import AuthFlow from '../pages/AuthFlow';
import TemplatesPage from '../templates';
import About from '../pages/About';

const Pricing = lazy(() => import('../pages/Pricing'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Account = lazy(() => import('../pages/Account'));
const Admin = lazy(() => import('../pages/Admin'));
const TemplateEditPage = lazy(() => import('../templates/[id]'));
const PublicPortfolio = lazy(() => import('../pages/PublicPortfolio'));
const CustomWebsiteDevelopment = lazy(() => import('../pages/CustomWebsiteDevelopment'));
const PolicyPage = lazy(() => import('../pages/Policies').then((m) => ({ default: m.PolicyPage })));

function PageLoader() {
  return (
    <main className="content-page" role="status">
      <p className="page-lede">Loading…</p>
    </main>
  );
}

const withSuspense = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/templates',
        element: <TemplatesPage />,
      },
      {
        path: '/templates/resume',
        element: <TemplatesPage defaultType="resume" />,
      },
      {
        path: '/templates/website',
        element: <TemplatesPage defaultType="website" />,
      },
      {
        path: '/custom-website-development',
        element: withSuspense(<CustomWebsiteDevelopment />),
      },
      {
        path: '/dashboard',
        element: withSuspense(<Dashboard />),
      },
      {
        path: '/admin',
        element: withSuspense(<Admin />),
      },
      {
        path: '/account',
        element: withSuspense(<Account />),
      },
      {
        path: '/create/:id',
        element: withSuspense(<TemplateEditPage />),
      },
      {
        path: '/service',
        element: <Service />,
      },
      {
        path: '/pricing',
        element: withSuspense(<Pricing />),
      },
      {
        path: '/contact',
        element: <Contact />,
      },
      { path: '/about', element: <About /> },
      { path: '/privacy', element: withSuspense(<PolicyPage page="privacy" />) },
      { path: '/terms', element: withSuspense(<PolicyPage page="terms" />) },
      { path: '/cookies', element: withSuspense(<PolicyPage page="cookies" />) },
      { path: '/faq', element: withSuspense(<PolicyPage page="faq" />) },
    ],
  },
  { path: '/p/:slug', element: withSuspense(<PublicPortfolio />) },
  {
    path: '/signup',
    element: <AuthPage mode="signup" />,
  },
  {
    path: '/signin',
    element: <AuthPage mode="signin" />,
  },
  { path: '/verify-email', element: <AuthFlow mode="verify" /> },
  { path: '/forgot-password', element: <AuthFlow mode="forgot" /> },
  { path: '/reset-password', element: <AuthFlow mode="reset" /> },
]);

const Routes = () => {
  return <RouterProvider router={router} />;
};

export default Routes;
