import { apiRequest, buildQuery } from './client';

const CONTACTS_STORAGE_KEY = 'location_voitures_contacts';

function readLocalContacts() {
  return JSON.parse(localStorage.getItem(CONTACTS_STORAGE_KEY) || '[]');
}

function writeLocalContacts(list) {
  localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(list));
}

export async function submitContactMessage(messageData) {
  try {
    return await apiRequest(
      '/contact',
      {
        method: 'POST',
        body: JSON.stringify(messageData),
      },
      'Failed to submit contact message.',
    );
  } catch {
    const local = readLocalContacts();
    const newMsg = {
      id: Date.now(),
      name: messageData.name,
      email: messageData.email,
      phone: messageData.phone || '',
      subject: messageData.subject || 'Concierge Rental Inquiry',
      message: messageData.message,
      status: 'unread',
      created_at: new Date().toISOString(),
    };
    local.unshift(newMsg);
    writeLocalContacts(local);
    return { status: 'success', message: 'Concierge request stored locally.', data: newMsg };
  }
}

export async function getContactMessages(params = {}) {
  const qs = buildQuery({
    status: params.status,
    search: params.search,
  });

  try {
    return await apiRequest(`/contact-messages${qs}`, { method: 'GET' }, 'Failed to fetch contact inquiries.');
  } catch {
    const local = readLocalContacts();
    let filtered = [...local];
    if (params.status && params.status !== 'all') {
      filtered = filtered.filter((m) => m.status === params.status);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          (m.name && m.name.toLowerCase().includes(q)) ||
          (m.email && m.email.toLowerCase().includes(q)) ||
          (m.message && m.message.toLowerCase().includes(q)),
      );
    }
    return {
      status: 'success',
      data: filtered,
      counts: {
        all: local.length,
        unread: local.filter((m) => m.status === 'unread').length,
        read: local.filter((m) => m.status === 'read').length,
        replied: local.filter((m) => m.status === 'replied').length,
        archived: local.filter((m) => m.status === 'archived').length,
      },
    };
  }
}

export async function updateContactMessageStatus(id, payload = {}) {
  try {
    return await apiRequest(
      `/contact-messages/${id}/status`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
      'Failed to update inquiry status.',
    );
  } catch (err) {
    const local = readLocalContacts();
    const index = local.findIndex((m) => String(m.id) === String(id));
    if (index !== -1) {
      if (payload.status) local[index].status = payload.status;
      if (payload.admin_reply) {
        local[index].admin_reply = payload.admin_reply;
        local[index].replied_at = new Date().toISOString();
        local[index].status = 'replied';
      }
      writeLocalContacts(local);
      return { status: 'success', data: local[index] };
    }
    throw err;
  }
}

export async function deleteContactMessage(id) {
  try {
    return await apiRequest(
      `/contact-messages/${id}`,
      {
        method: 'DELETE',
      },
      'Failed to delete inquiry.',
    );
  } catch {
    const local = readLocalContacts();
    const updated = local.filter((m) => String(m.id) !== String(id));
    writeLocalContacts(updated);
    return { status: 'success' };
  }
}
