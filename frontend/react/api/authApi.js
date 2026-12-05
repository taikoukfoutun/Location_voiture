import { apiRequest, clearStoredUser } from './client';

export async function registerUser({ name, email, password, passwordConfirmation }) {
  return apiRequest(
    '/register',
    {
      method: 'POST',
      body: JSON.stringify({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      }),
    },
    'Registration failed. Please check your inputs.',
  );
}

export async function loginUser({ email, password }) {
  return apiRequest(
    '/login',
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    },
    'Login failed. Invalid email or password.',
  );
}

export async function logoutUser() {
  try {
    await apiRequest('/logout', { method: 'POST' }, 'Logout failed.');
  } catch {
    // Ignore network error on logout to always allow local cleanup
  } finally {
    clearStoredUser();
  }
}
