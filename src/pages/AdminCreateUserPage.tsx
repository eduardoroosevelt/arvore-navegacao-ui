import { useState } from "react";

import { createUser } from "@/api/admin";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AdminCreateUserPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [roles, setRoles] = useState("ROLE_USER");
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const user = await createUser({ username, password, roles, enabled });
      setSuccess(`Usuário ${user.username} criado com sucesso.`);
      setUsername("");
      setPassword("");
      setRoles("ROLE_USER");
      setEnabled(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Falha ao criar usuário.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Criar usuário</CardTitle>
        <CardDescription>
          Endpoint: <span className="font-medium">POST /api/admin/users</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="username">
              Username
            </label>
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="novo.usuario"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              Senha
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="senha segura"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="roles">
              Roles
            </label>
            <select
              id="roles"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={roles}
              onChange={(event) => setRoles(event.target.value)}
            >
              <option value="ROLE_USER">ROLE_USER</option>
              <option value="ROLE_ADMIN">ROLE_ADMIN</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="enabled"
              type="checkbox"
              className="h-4 w-4 rounded border-input"
              checked={enabled}
              onChange={(event) => setEnabled(event.target.checked)}
            />
            <label htmlFor="enabled" className="text-sm font-medium">
              Usuário habilitado
            </label>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Erro ao criar usuário</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert>
              <AlertTitle>Usuário criado</AlertTitle>
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" disabled={loading}>
            {loading ? "Salvando..." : "Criar usuário"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
