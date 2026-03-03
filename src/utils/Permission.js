export const hasPermission = (user, requiredPermission) => {
  if (!user || !user.permissions) return false;
  return user.permissions.includes(requiredPermission);
};