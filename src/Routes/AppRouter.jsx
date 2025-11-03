import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import NotFound from "../Pages/NotFound";
import TodoPage from "../Pages/TodoPage";
import Layout from "../components/layouts/Layout";
import { TodoContextProvider } from "../context/TodoContext";

function AppRouter() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (<TodoContextProvider><TodoPage /></TodoContextProvider>),
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default AppRouter;
