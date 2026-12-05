import { apiRequest, buildQuery, getStoredUser, setStoredUser } from './client';

export async function getUserProfile(userId) {
  if (!userId) return getStoredUser();
  try {
    const data = await apiRequest(`/users/${userId}/profile`, { method: 'GET' }, 'Failed to fetch user profile.');
    if (data.user) {
      const currentUser = getStoredUser() || {};
      const merged = { ...currentUser, ...data.user };
      setStoredUser(merged);
      return merged;
    }
  } catch (e) {
    console.warn('Could not fetch remote user profile, using stored user', e);
  }
  return getStoredUser();
}

export async function updateUserProfile(userId, profileData) {
  try {
    const data = await apiRequest(
      `/users/${userId}/profile`,
      {
        method: 'POST',
        body: JSON.stringify(profileData),
      },
      'Failed to update profile.',
    );

    const currentUser = getStoredUser() || {};
    const updatedUser = {
      ...currentUser,
      ...(data.user || profileData),
      license_uploaded: Boolean(
        data.user?.license_uploaded ||
        profileData.license_uploaded ||
        profileData.license_document ||
        currentUser.license_uploaded
      ),
      has_avatar: Boolean(data.user?.avatar || profileData.avatar || currentUser.avatar),
    };
    setStoredUser(updatedUser);
    return { status: 'success', user: updatedUser, data };
  } catch (err) {
    console.warn('API update fallback to local storage:', err);
    const currentUser = getStoredUser() || {};
    const updated = {
      ...currentUser,
      ...profileData,
      license_uploaded: Boolean(profileData.license_uploaded || profileData.license_document || currentUser.license_uploaded),
      has_avatar: Boolean(profileData.avatar || currentUser.avatar),
    };
    setStoredUser(updated);
    return { status: 'success', user: updated };
  }
}

export async function getAdminUsers(params = {}) {
  const qs = buildQuery({
    search: params.search,
    status: params.status && params.status !== 'all' ? params.status : undefined,
    role: params.role,
  });
  return apiRequest(`/admin/users${qs}`, {}, 'Failed to fetch registered users.');
}

export async function toggleUserStatus(id, isActive) {
  return apiRequest(
    `/admin/users/${id}/status`,
    {
      method: 'PUT',
      body: JSON.stringify(typeof isActive === 'boolean' ? { is_active: isActive } : {}),
    },
    'Failed to update user status.',
  );
}

export async function deleteUserAccount(id) {
  return apiRequest(
    `/admin/users/${id}`,
    {
      method: 'DELETE',
    },
    'Failed to delete user account.',
  );
}
