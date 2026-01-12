# Árvore de Navegação UI

SPA em React (Vite + TypeScript) com shadcn/ui, axios e zustand para consumir um backend Spring Boot com autenticação HTTP Basic.

## Requisitos

- Node.js 18+
- Backend Spring Boot rodando em `http://localhost:8080`

## Instalação

```bash
npm install
```

## Executar

```bash
npm run dev
```

## Como usar

1. Acesse `http://localhost:5173/login`.
2. Faça login com:
   - `admin / admin123` (ROLE_ADMIN)
   - `user / user123` (ROLE_USER)
3. Após autenticar, o menu dinâmico será carregado e exibido na sidebar.
4. Clique nos itens para navegar para rotas geradas dinamicamente.

## Integração com o backend

- Base URL: `http://localhost:8080`
- Auth: HTTP Basic para endpoints protegidos.
- Menu: `GET /api/menu`

### Endpoints administrativos (ROLE_ADMIN)

- `POST /api/admin/permissions`
- `POST /api/admin/users`
- `POST /api/admin/menu-items`
- `POST /api/admin/users/{userId}/permissions/{permissionId}`
- `POST /api/admin/menu-items/{menuId}/permissions/{permissionId}`

> **Nota de segurança**: este projeto mantém o token Basic em memória e em `sessionStorage` apenas para fins de demo local. Em produção, use JWT/refresh tokens com armazenamento seguro.
