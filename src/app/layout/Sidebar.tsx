import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";
import { findActiveRoute } from "@/utils/tree";

interface SidebarProps {
  items: MenuItem[];
}

export function Sidebar({ items }: SidebarProps) {
  const location = useLocation();
  const activeRoute = useMemo(
    () => findActiveRoute(items, location.pathname.replace("/app", "")),
    [items, location.pathname]
  );

  return (
    <aside className="rounded-lg border border-border bg-background p-4 shadow-sm">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Navegação
      </p>
      <nav className="space-y-2">
        {items.map((item) => (
          <MenuNode key={item.id} item={item} activeRoute={activeRoute?.path ?? null} />
        ))}
      </nav>
    </aside>
  );
}

interface MenuNodeProps {
  item: MenuItem;
  activeRoute: string | null;
}

function MenuNode({ item, activeRoute }: MenuNodeProps) {
  const hasChildren = item.children?.length > 0;
  const isActive = item.route ? activeRoute?.startsWith(item.route) : false;
  const hasActiveChild = hasChildren
    ? item.children.some(
        (child) => child.route && activeRoute?.startsWith(child.route)
      )
    : false;

  if (hasChildren) {
    return (
      <Collapsible defaultOpen={isActive || hasActiveChild}>
        <CollapsibleTrigger asChild>
          <button
            className={cn(
              "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition",
              isActive || hasActiveChild
                ? "bg-secondary text-secondary-foreground"
                : "hover:bg-muted"
            )}
          >
            <span>{item.label}</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2 space-y-1 pl-3">
          {item.children.map((child) => (
            <MenuNode key={child.id} item={child} activeRoute={activeRoute} />
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  if (item.route) {
    return (
      <NavLink
        to={`/app${item.route}`}
        className={({ isActive: routeActive }) =>
          cn(
            "block rounded-md px-3 py-2 text-sm transition",
            routeActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          )
        }
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div className="rounded-md px-3 py-2 text-sm text-muted-foreground">
      {item.label}
    </div>
  );
}
