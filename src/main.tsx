import React from "react";
import ReactDOM from "react-dom/client";
import {
  createHashRouter,
  RouterProvider,
} from "react-router-dom";
import FilterPage, { loader } from "./FilterPage";
import "./index.css";

const router = createHashRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);