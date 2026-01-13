export interface PermissionEntity {
  id: number;
  code: string;
}

export interface UserEntity {
  id: number;
  username: string;
  enabled: boolean;
  roles: string;
  permissions: PermissionEntity[];
}

export interface MenuItemEntity {
  id: number;
  code: string;
  label: string;
  route: string | null;
  icon: string | null;
  orderIndex: number;
  enabled: boolean;
  parent: MenuItemEntity | null;
  requiredPermissions: PermissionEntity[];
}

export interface CreatePermissionPayload {
  code: string;
}

export interface CreateUserPayload {
  username: string;
  password: string;
  roles: string;
  enabled: boolean;
}

export interface CreateMenuItemPayload {
  code: string;
  label: string;
  route: string | null;
  icon: string | null;
  parentId: number | null;
  orderIndex: number;
  enabled: boolean;
}
