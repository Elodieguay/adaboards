<<<<<<< Updated upstream
=======
import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Outlet,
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
import BoardById from "@/pages/board/BoardById";

// guard minimal qui check /auth/me (TanStack Query)
function RequireAuth() {
  const { data, isLoading, isError } = useMe();
  if (isLoading) return <p>Chargement...</p>;
  if (isError || !data) return <Navigate to="/signin" />;
  return <Outlet />;
}

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route element={<RequireAuth />}>
        {/* parent: /dashboard/:id */}
        <Route path="dashboard/:id" element={<Outlet/>}>
          {/* index → liste des boards de cet utilisateur */}
          <Route index element={<Dashboard />} />
          {/* enfant → /dashboard/:id/:boardId */}
          <Route path=":boardId" element={<BoardById />} />
        </Route>
      </Route>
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
>>>>>>> Stashed changes
