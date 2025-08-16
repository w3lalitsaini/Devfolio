import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-5xl font-bold text-red-500 mb-4">Oops!</h1>
      <p className="text-xl text-gray-700 mb-2">Something went wrong.</p>

      {error?.status && (
        <p className="text-gray-600 mb-4">
          <strong>{error.status}</strong>: {error.statusText || "Unknown Error"}
        </p>
      )}

      <a
        href="/"
        className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Go Home
      </a>
    </div>
  );
};

export default ErrorPage;
