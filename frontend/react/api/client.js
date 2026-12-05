export const API_BASE_URL = 'http://127.0.0.1:8000/api';
const STORAGE_KEY = 'location_voitures_user';

/**
 * Shared fetch + JSON error-handling wrapper for API requests.
 */
export async function apiRequest(path, options = {}, fallbackError = 'Request failed.') {
  const isFormData = options.body instanceof FormData;
  const headers = {
    Accept: 'application/json',
    ...(!isFormData && options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || fallbackError);
    error.errors = data.errors || {};
    throw error;
  }
  return data;
}

/**
 * Build a URL query string from a key/value filter map, skipping falsy values.
 */
export function buildQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value);
    }
  });
  const str = query.toString();
  return str ? `?${str}` : '';
}

export function getStoredUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (!user) {
    clearStoredUser();
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch {
    try {
      // Safe fallback if quota is exceeded due to high-res data URLs
      const safeUser = {
        ...user,
        avatar: user.avatar && user.avatar.length > 60000 ? user.avatar.slice(0, 60000) : user.avatar,
        license_document: user.license_document && user.license_document.length > 60000 ? null : user.license_document,
        license_uploaded: Boolean(user.license_uploaded || user.license_document),
        has_avatar: Boolean(user.avatar || user.has_avatar),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
    } catch {
      // Ignore fallback failure
    }
  }
}

export function clearStoredUser() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
