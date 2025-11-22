import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import {
    Routes,
    Route,
    Link,
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import About from "./pages/About.jsx";
import Blog from "./pages/Blog.jsx";
import Cars from "./pages/Cars.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Single from "./pages/Single.jsx";
import Flaticon from "./pages/Flaticon.jsx";
import Demo from "./pages/Demo.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import "./styles/forms.css";
import AdminLayout from "./components/admin/AdminLayout.jsx";
import UserLayout from "./components/admin/UserLayout.jsx";
import Create from "./components/admin/Create.jsx";
export const router = createBrowserRouter([
    {
        element: <AdminLayout />,
        children: [
            { path: "admin/dashboard", element: <UserLayout /> },
            { path: "admin/add", element: <Create /> },
        ],
    },

    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/blog", element: <Blog /> },
    { path: "/cars", element: <Cars /> },
    { path: "/contact", element: <Contact /> },
    { path: "/services", element: <Services /> },
    { path: "/single", element: <Single /> },
    { path: "/fonts/flaticon/font/flaticon", element: <Flaticon /> },
    { path: "/fonts/icomoon/demo", element: <Demo /> },

    { path: "/handyman-master", element: <Home /> },
    { path: "/handyman-master/about", element: <About /> },
    { path: "/handyman-master/blog", element: <Blog /> },
    { path: "/handyman-master/cars", element: <Cars /> },
    { path: "/handyman-master/contact", element: <Contact /> },
    { path: "/handyman-master/services", element: <Services /> },
    { path: "/handyman-master/single", element: <Single /> },
    {
        path: "/handyman-master/fonts/flaticon/font/flaticon",
        element: <Flaticon />,
    },
    { path: "/handyman-master/fonts/icomoon/demo", element: <Demo /> },
    { path: "/dang-ky", element: <Register /> },
    { path: "/dang-nhap", element: <Login /> },
]);
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<RouterProvider router={router}></RouterProvider>);
