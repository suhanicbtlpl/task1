export const hasPermission = (user, roles, permissionName, allPermissions = []) => {
  if (!user) return false;

  const role = roles.find(r => r.id === user.roleId);
  if (!role) return false;

  // Find the permission object by name
  const permObj = allPermissions.find(p => p.name === permissionName);
  if (!permObj) return role.permissions.includes(permissionName); // fallback for simple cases

  return role.permissions.includes(permObj.id);
};