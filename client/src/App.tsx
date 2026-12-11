import { createBrowserRouter, RouterProvider } from "react-router";
import RegisterPage from "./features/auth/pages/RegisterPage";
import LoginPage from "./features/auth/pages/LoginPage";
import { PublicOnlyRoute } from "./features/auth/components/PublicOnlyRoute";
import HomePage from "./pages/HomePage";
import ContactsPage from "./features/contacts/pages/ContactsPage";
import { ProtectedRoute } from "./features/auth/components/ProtectedRoute";
import RootErrorBoundary from "./components/RootErrorBoundary";
import AppLayout from "./layouts/AppLayout";
import AccountPage from "./features/account/pages/AccountPage";

const router = createBrowserRouter([
  {
    ErrorBoundary: RootErrorBoundary,
    children: [
      {
        Component: PublicOnlyRoute,
        children: [
          { path: "/login", Component: LoginPage },
          { path: "/register", Component: RegisterPage },
        ],
      },
      {
        Component: AppLayout,
        children: [
          { index: true, Component: HomePage },
          {
            Component: ProtectedRoute,
            children: [
              { path: "/contacts", Component: ContactsPage },
              { path: "/account", Component: AccountPage },
            ],
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
