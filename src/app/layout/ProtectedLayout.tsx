import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import { Header } from "@/app/layout/Header";
import { Sidebar } from "@/app/layout/Sidebar";
import { useAuthStore } from "@/store/auth.store";
import { useMenuStore } from "@/store/menu.store";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ProtectedLayout() {
  const token = useAuthStore((state) => state.token);
  const { menu, loading, error, loadMenu } = useMenuStore();

  useEffect(() => {
    if (token && menu.length === 0 && !loading) {
      loadMenu().catch(() => undefined);
    }
  }, [token, menu.length, loading, loadMenu]);

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[260px_1fr] gap-4 px-4 py-6">
        <Sidebar items={menu} />
        <main className="rounded-lg border border-border bg-background p-6 shadow-sm">
          {loading && (
            <div className="space-y-3">
              <div className="h-5 w-40 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            </div>
          )}

          {!loading && error && (
            <Alert variant="destructive" className="space-y-2">
              <AlertTitle>Não foi possível carregar o menu</AlertTitle>
              <AlertDescription>
                {error}
                <div className="mt-4">
                  <Button onClick={() => void loadMenu()}>Tentar novamente</Button>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {!loading && !error && <Outlet />}
        </main>
      </div>
    </div>
  );
}
