import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <p className="text-sm text-muted-foreground">
        A rota solicitada não está disponível no menu atual.
      </p>
      <Button asChild>
        <Link to="/app">Voltar ao início</Link>
      </Button>
    </div>
  );
}
