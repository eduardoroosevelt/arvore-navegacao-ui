import type { MenuItem } from "@/types/menu";

export type MenuRoute = {
  path: string;
  label: string;
  code: string;
};

export function flattenMenu(menu: MenuItem[]): MenuRoute[] {
  const routes: MenuRoute[] = [];

  const walk = (items: MenuItem[]) => {
    items.forEach((item) => {
      if (item.route) {
        routes.push({ path: item.route, label: item.label, code: item.code });
      }
      if (item.children?.length) {
        walk(item.children);
      }
    });
  };

  walk(menu);
  return routes;
}

export function findActiveRoute(menu: MenuItem[], pathname: string) {
  const routes = flattenMenu(menu);
  return routes.find((route) => pathname.startsWith(route.path));
}
