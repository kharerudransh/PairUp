import { lazy, Suspense } from "react";
import { AnimatePresence } from "motion/react";
import { Route, Routes, useLocation } from "react-router-dom";
import Spinner from "@/components/common/Spinner";
import { ROUTES } from "@/constants/routes";
import Dashboard from "@/pages/Dashboard";
import Home from "@/pages/Home";
import JoinEditor from "@/pages/JoinEditor";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import Register from "@/pages/Register";
import ProtectedRoute from "@/routes/ProtectedRoute";

const EditorPage = lazy(() => import("@/pages/EditorPage"));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-background text-text-muted">
    <Spinner size="lg" label="Loading page" />
  </div>
);

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route
            path={ROUTES.EDITOR}
            element={
              <Suspense fallback={<RouteFallback />}>
                <EditorPage />
              </Suspense>
            }
          />
          <Route path={ROUTES.JOIN_EDITOR} element={<JoinEditor />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
