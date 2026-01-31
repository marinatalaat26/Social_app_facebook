import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout/MainLayout";
import NewsFeed from "./pages/NewsFeed/NewsFeed";
import Notfound from "./pages/Notfound/Notfound";
import AuthLayout from "./Layouts/AuthLayout/AuthLayout";
import Register from "./pages/Auth/Register/Register";
import Login from "./pages/Auth/Login/Login";
import UserProfile from "./pages/UserProfile/UserProfile";
import PostDetails from "./pages/PostDetails/PostDetails";
import AppProtectedRoutes from "./components/protectedRoutes/AppProtectedRoutes";
import AuthProtectedRoutes from "./components/protectedRoutes/AuthProtectedRoutes";

import { Online, Offline } from "react-detect-offline";
import { addToast, Button } from "@heroui/react";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: (
        <AppProtectedRoutes>
          <MainLayout />
        </AppProtectedRoutes>
      ),
      children: [
        { index: true, element: <Navigate to="/home" /> },
        { path: "/home", element: <NewsFeed /> },
        { path: "/profile", element: <UserProfile /> },
        { path: "post-details/:id", element: <PostDetails /> },
        { path: "*", element: <Notfound /> },
      ],
    },
    {
      path: "",
      element: (
        <AuthProtectedRoutes>
          <AuthLayout />
        </AuthProtectedRoutes>
      ),
      children: [
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
      ],
    },
  ]);

  return (
    <>
      {/* Online / Offline Notifications */}
      <div className="pt-3 text-center space-y-2">
        <Online>
          <Button
            variant="flat"
            onPress={() =>
              addToast({ title: "You are online ✅", description: "Network is active" })
            }
          >
            Online
          </Button>
        </Online>
        <Offline>
          <Button
            variant="flat"
            onPress={() =>
              addToast({ title: "You are offline ⚠️", description: "No network connection" })
            }
          >
            Offline
          </Button>
        </Offline>
      </div>

      {/* Router */}
      <RouterProvider router={router} />
    </>
  );
}
