import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "@/app/routes/ProtectedRoute";
import { ProtectedLayout } from "@/app/layout/ProtectedLayout";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";
import { HomePage } from "@/pages/HomePage";
import { AdminCreateUserPage } from "@/pages/AdminCreateUserPage";
import { useMenuStore } from "@/store/menu.store";
import { flattenMenu } from "@/utils/tree";

export function App() {
  const menu = useMenuStore((state) => state.menu);
  const dynamicRoutes = flattenMenu(menu);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<ProtectedLayout />}>
            <Route index element={<HomePage />} />
            <Route path="admin/users" element={<AdminCreateUserPage />} />
            {dynamicRoutes.map((route) => (
              <Route
                key={route.code}
                path={route.path.replace(/^\\//, "")}
                element={<PlaceholderPage label={route.label} route={route.path} />}
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
