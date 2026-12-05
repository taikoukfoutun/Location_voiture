import { apiRequest, buildQuery } from './client';

const RESERVATIONS_STORAGE_KEY = 'location_voitures_reservations';

function readLocalReservations() {
  return JSON.parse(localStorage.getItem(RESERVATIONS_STORAGE_KEY) || '[]');
}

function writeLocalReservations(list) {
  localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(list));
}

export async function getReservations(params = {}) {
  const qs = buildQuery({
    user_id: params.user_id,
    status: params.status,
    search: params.search,
  });

  try {
    return await apiRequest(`/reservations${qs}`, {}, 'Failed to fetch reservations.');
  } catch {
    const local = readLocalReservations();
    let filtered = local;
    if (params.user_id) filtered = filtered.filter((r) => String(r.user_id) === String(params.user_id));
    if (params.status && params.status !== 'all') filtered = filtered.filter((r) => r.status === params.status);
    return {
      status: 'success',
      data: filtered,
      counts: {
        all: local.length,
        pending: local.filter((r) => r.status === 'pending').length,
        confirmed: local.filter((r) => r.status === 'confirmed').length,
        rejected: local.filter((r) => r.status === 'rejected').length,
        completed: local.filter((r) => r.status === 'completed').length,
      },
    };
  }
}

export async function createReservation(reservationData) {
  try {
    return await apiRequest(
      '/reservations',
      {
        method: 'POST',
        body: JSON.stringify(reservationData),
      },
      'Failed to submit reservation.',
    );
  } catch {
    const local = readLocalReservations();
    const newReservation = {
      id: Date.now(),
      status: 'pending',
      payment_status: 'unpaid',
      created_at: new Date().toISOString(),
      ...reservationData,
    };
    local.unshift(newReservation);
    writeLocalReservations(local);
    return { status: 'success', message: 'Reservation recorded.', data: newReservation };
  }
}

export async function updateReservationStatus(
  id,
  { status, admin_message, pickup_appointment, pickup_location },
) {
  try {
    return await apiRequest(
      `/reservations/${id}/status`,
      {
        method: 'PUT',
        body: JSON.stringify({ status, admin_message, pickup_appointment, pickup_location }),
      },
      'Failed to update reservation status.',
    );
  } catch (err) {
    const local = readLocalReservations();
    const index = local.findIndex((r) => String(r.id) === String(id));
    if (index !== -1) {
      local[index].status = status;
      if (admin_message !== undefined) local[index].admin_message = admin_message;
      if (pickup_appointment !== undefined) local[index].pickup_appointment = pickup_appointment;
      if (pickup_location !== undefined) local[index].pickup_location = pickup_location;
      if (status === 'confirmed') local[index].approved_at = new Date().toISOString();
      writeLocalReservations(local);
      return { status: 'success', data: local[index] };
    }
    throw err;
  }
}

export async function updateRentalPaymentStatus(id, { payment_status, payment_method }) {
  try {
    return await apiRequest(
      `/reservations/${id}/payment-status`,
      {
        method: 'PUT',
        body: JSON.stringify({ payment_status, payment_method }),
      },
      'Failed to update payment status.',
    );
  } catch (err) {
    const local = readLocalReservations();
    const index = local.findIndex((r) => String(r.id) === String(id));
    if (index !== -1) {
      local[index].payment_status = payment_status;
      if (payment_method) local[index].payment_method = payment_method;
      if (payment_status === 'paid' && !local[index].paid_at) {
        local[index].paid_at = new Date().toISOString();
        local[index].transaction_id =
          local[index].transaction_id ||
          'LV-POS-' + new Date().getFullYear() + '-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      }
      writeLocalReservations(local);
      return { status: 'success', data: local[index] };
    }
    throw err;
  }
}
