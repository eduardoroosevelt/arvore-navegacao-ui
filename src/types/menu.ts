export interface MenuItem {
  id: number;
  code: string;
  label: string;
  route: string | null;
  icon: string | null;
  children: MenuItem[];
}
