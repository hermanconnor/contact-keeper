import { createBrowserRouter, RouterProvider } from "react-router";
import RegisterPage from "./features/auth/pages/RegisterPage";
import LoginPage from "./features/auth/pages/LoginPage";
import { PublicOnlyRoute } from "./features/auth/components/PublicOnlyRoute";
import HomePage from "./pages/HomePage";
import ContactsPage from "./features/contacts/pages/ContactsPage";
import { ProtectedRoute } from "./features/auth/components/ProtectedRoute";
import { AuthGate } from "./features/auth/components/AuthGate";
import RootErrorBoundary from "./components/RootErrorBoundary";
import AppLayout from "./layouts/AppLayout";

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
          // Public Landing Page
          { index: true, Component: HomePage },

          // Protected Routes - AuthGate blocks page body if unauthenticated or server down
          {
            Component: AuthGate,
            children: [
              {
                Component: ProtectedRoute,
                children: [{ path: "/contacts", Component: ContactsPage }],
              },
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
