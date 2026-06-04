import { createBrowserRouter } from "react-router-dom";
import Home from "../components/home";
import { XlPlants } from "../components/XL-Plants";
import { Login } from "../components/login";
import { Register } from "../components/register";
import { ForgotPassword } from "../components/forgot-password";
import App from "../App";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "xl-plants", element: <XlPlants /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> }
    ]
  }
]);

export default router;