import { apiClient } from "@/api/axios";
import type {
  CreateMenuItemPayload,
  CreatePermissionPayload,
  CreateUserPayload,
  MenuItemEntity,
  PermissionEntity,
  UserEntity
} from "@/types/admin";

export async function createPermission(payload: CreatePermissionPayload) {
  const response = await apiClient.post<PermissionEntity>(
    "/api/admin/permissions",
    payload
  );
  return response.data;
}

export async function createUser(payload: CreateUserPayload) {
  const response = await apiClient.post<UserEntity>("/api/admin/users", payload);
  return response.data;
}

export async function createMenuItem(payload: CreateMenuItemPayload) {
  const response = await apiClient.post<MenuItemEntity>(
    "/api/admin/menu-items",
    payload
  );
  return response.data;
}

export async function assignPermissionToUser(userId: number, permissionId: number) {
  const response = await apiClient.post<UserEntity>(
    `/api/admin/users/${userId}/permissions/${permissionId}`
  );
  return response.data;
}

export async function assignPermissionToMenuItem(
  menuId: number,
  permissionId: number
) {
  const response = await apiClient.post<MenuItemEntity>(
    `/api/admin/menu-items/${menuId}/permissions/${permissionId}`
  );
  return response.data;
}
