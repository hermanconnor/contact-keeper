import { createBrowserRouter, RouterProvider } from "react-router";
import RegisterPage from "./features/auth/pages/RegisterPage";
import LoginPage from "./features/auth/pages/LoginPage";
import { PublicOnlyRoute } from "./features/auth/components/PublicOnlyRoute";

const router = createBrowserRouter([
  {
    children: [
      {
        Component: PublicOnlyRoute,
        children: [
          { path: "/register", Component: RegisterPage },
          { path: "/login", Component: LoginPage },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
