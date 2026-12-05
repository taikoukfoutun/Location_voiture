import { apiRequest, buildQuery } from './client';

export async function getCars(params = {}) {
  const qs = buildQuery({
    status: params.status,
    category: params.category,
    search: params.search,
  });
  const data = await apiRequest(`/cars${qs}`, {}, 'Failed to load fleet.');
  return data.data || [];
}

export async function createCar(formData) {
  return apiRequest(
    '/cars',
    {
      method: 'POST',
      body: formData,
    },
    'Failed to create car.',
  );
}

export async function updateCar(id, formData) {
  return apiRequest(
    `/cars/${id}`,
    {
      method: 'POST',
      body: formData,
    },
    'Failed to update car.',
  );
}

export async function deleteCar(id) {
  return apiRequest(
    `/cars/${id}`,
    {
      method: 'DELETE',
    },
    'Failed to delete car.',
  );
}
