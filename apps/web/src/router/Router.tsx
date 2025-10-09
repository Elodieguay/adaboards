import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom";
import { useMe } from "@/hooks/auth/query";
import { JSX } from "react";
import RootLayout from "./Layout";
import LandingPage from "@/pages/landingPage/LandingPage";
import SignIn from "@/pages/auth/SignIn";
import SignUp from "@/pages/auth/SignUp";
import Dashboard from "@/pages/board/Dashboard";
import NotFound from "@/pages/notFound/NotFound";

// guard minimal qui check /auth/me (TanStack Query)
function RequireAuth({ children }: { children: JSX.Element }) {
  const { data, isLoading, isError } = useMe();
  if (isLoading) return <p>Chargement...</p>;
  if (isError) return <Navigate to="/signin" />;
  return children;
}

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/dashboard/:id"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);
const Router = (): JSX.Element => {
    return (
        <>
            <RouterProvider router={router} />
        </>
    );
};

export default Router;