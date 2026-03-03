/**
 * This function checks if a specific user has a required permission.
 * 
 * @param {Object} user - The current logged-in user object
 * @param {Array} roles - All available roles in the system
 * @param {String} requiredPermissionName - The name of the permission we want to check (e.g. "CREATE_STAFF")
 * @param {Array} permissions - The list of all permission objects (with IDs and Names)
 * @returns {Boolean} - True if user has permission, False otherwise
 */
export const hasPermission = (user, roles, requiredPermissionName, permissions) => {
  // 1. If no user is logged in, they have no permissions.
  if (!user || !user.roleId) return false;

  // 2. Find the full ROLE object based on the user's roleId.
  const userRole = roles.find(r => r.id === user.roleId);
  if (!userRole) return false;

  // 3. Find the ID of the permission we are looking for.
  // Example: Find ID for "CREATE_STAFF" -> maybe it's "p2"
  const targetPermission = permissions.find(p => p.name === requiredPermissionName);
  if (!targetPermission) return false;

  // 4. Check if the user's role contains that permission ID.
  return userRole.permissions.includes(targetPermission.id);
};