import { apiRequest, buildQuery } from './client';

export async function getGestionnaires(params = {}) {
  const qs = buildQuery({ search: params.search });
  const data = await apiRequest(`/admin/gestionnaires${qs}`, {}, 'Failed to fetch gestionnaires.');
  return data.data || [];
}

export async function createGestionnaire({ name, email, password }) {
  return apiRequest(
    '/admin/gestionnaires',
    {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    },
    'Failed to create gestionnaire.',
  );
}

export async function updateGestionnaire(id, { name, email, password }) {
  return apiRequest(
    `/admin/gestionnaires/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify({ name, email, password }),
    },
    'Failed to update gestionnaire.',
  );
}

export async function deleteGestionnaire(id) {
  return apiRequest(
    `/admin/gestionnaires/${id}`,
    {
      method: 'DELETE',
    },
    'Failed to delete gestionnaire.',
  );
}
