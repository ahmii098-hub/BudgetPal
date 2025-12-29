import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../Components/Login";
import Signup from "../Components/Signup";
import LandingPage from "../Components/LandingPage";
import HomePage from "../Components/HomePage";
import About from "../Components/About"; 





const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/Login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/homepage", element: <HomePage /> },
  { path: "/about", element: <About /> },
]);

const App = () => <RouterProvider router={router} />;

export default App;
