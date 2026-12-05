import { useState, useEffect, useCallback } from 'react';
import { getCars, createCar, updateCar, deleteCar } from '../../api/carsApi';
import {
  getGestionnaires,
  createGestionnaire,
  updateGestionnaire,
  deleteGestionnaire,
} from '../../api/gestionnairesApi';
import {
  getReservations,
  updateReservationStatus,
  updateRentalPaymentStatus,
} from '../../api/reservationsApi';
import {
  getContactMessages,
  updateContactMessageStatus,
  deleteContactMessage,
} from '../../api/contactApi';
import { getAdminUsers, toggleUserStatus } from '../../api/usersApi';
import {
  IconArrowLeft,
  IconCalendar,
  IconCar,
  IconMail,
  IconShield,
  IconStaff,
  IconUser,
} from '../../components/common/Icons';
import ReservationsTab from './tabs/ReservationsTab';
import MessagesTab from './tabs/MessagesTab';
import FleetTab from './tabs/FleetTab';
import GestionnairesTab from './tabs/GestionnairesTab';
import UsersTab from './tabs/UsersTab';
import ReservationInspectModal from './modals/ReservationInspectModal';
import ApprovalComposerModal from './modals/ApprovalComposerModal';
import IssueComposerModal from './modals/IssueComposerModal';
import MessageInspectModal from './modals/MessageInspectModal';
import CarFormModal from './modals/CarFormModal';
import GestionnaireFormModal from './modals/GestionnaireFormModal';
import ConfirmActionModal from './modals/ConfirmActionModal';
import '../../styles/adminDashboard.css';

function AdminDashboard({ user, onLogout, onBackToFleet }) {
  const isAdmin = user?.role === 'admin';
  const [activeTab, setActiveTab] = useState('reservations');
  const [alert, setAlert] = useState(null);

  // Reservations state
  const [reservations, setReservations] = useState([]);
  const [resLoading, setResLoading] = useState(false);
  const [resFilter, setResFilter] = useState('all');
  const [resSearch, setResSearch] = useState('');
  const [resCounts, setResCounts] = useState({ all: 0, pending: 0, confirmed: 0, rejected: 0, completed: 0 });
  const [selectedResForInspection, setSelectedResForInspection] = useState(null);
  const [approvalModalRes, setApprovalModalRes] = useState(null);
  const [approvalPickupDate, setApprovalPickupDate] = useState('');
  const [approvalPickupTime, setApprovalPickupTime] = useState('10:00');
  const [approvalPickupLocation, setApprovalPickupLocation] = useState('');
  const [approvalMessageText, setApprovalMessageText] = useState('');
  const [issueModalRes, setIssueModalRes] = useState(null);
  const [issueMessageText, setIssueMessageText] = useState('');
  const [selectedReasonKey, setSelectedReasonKey] = useState('');
  const [statusActionLoading, setStatusActionLoading] = useState(false);

  // Fleet state
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentCarId, setCurrentCarId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    category: 'Sports',
    license_plate: '',
    daily_rate: '',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    seating_capacity: 2,
    horsepower: '',
    status: 'available',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imagePreset, setImagePreset] = useState('');
  const [carToDelete, setCarToDelete] = useState(null);

  // Gestionnaires state (Super Admin)
  const [gestionnaires, setGestionnaires] = useState([]);
  const [loadingGestionnaires, setLoadingGestionnaires] = useState(false);
  const [gestSearch, setGestSearch] = useState('');
  const [isGestModalOpen, setIsGestModalOpen] = useState(false);
  const [gestModalMode, setGestModalMode] = useState('add');
  const [currentGestId, setCurrentGestId] = useState(null);
  const [gestSubmitting, setGestSubmitting] = useState(false);
  const [gestFormData, setGestFormData] = useState({ name: '', email: '', password: '' });
  const [gestToDelete, setGestToDelete] = useState(null);

  // Messages state
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [msgFilter, setMsgFilter] = useState('all');
  const [msgSearch, setMsgSearch] = useState('');
  const [msgCounts, setMsgCounts] = useState({ all: 0, unread: 0, read: 0, replied: 0, archived: 0 });
  const [selectedMsgForInspection, setSelectedMsgForInspection] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [msgActionLoading, setMsgActionLoading] = useState(false);

  // Users state (Super Admin)
  const [usersList, setUsersList] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState('all');
  const [userCounts, setUserCounts] = useState({ total: 0, active: 0, deactivated: 0 });
  const [userActionLoadingId, setUserActionLoadingId] = useState(null);
  const [userToToggleStatus, setUserToToggleStatus] = useState(null);

  // Loaders
  const loadMessages = useCallback(
    async (statusOverride, searchOverride) => {
      setMessagesLoading(true);
      try {
        const activeStatus = statusOverride !== undefined ? statusOverride : msgFilter;
        const activeSearch = searchOverride !== undefined ? searchOverride : msgSearch;
        const res = await getContactMessages({
          status: activeStatus !== 'all' ? activeStatus : undefined,
          search: activeSearch.trim() || undefined,
        });
        setMessages(res.data || []);
        if (res.counts) setMsgCounts(res.counts);
      } catch (err) {
        setAlert({ type: 'error', message: err.message || 'Error loading contact messages.' });
      } finally {
        setMessagesLoading(false);
      }
    },
    [msgFilter, msgSearch],
  );

  const loadUsers = useCallback(
    async (searchOverride, statusOverride) => {
      if (!isAdmin) return;
      setUsersLoading(true);
      try {
        const activeSearch = searchOverride !== undefined ? searchOverride : userSearch;
        const activeStatus = statusOverride !== undefined ? statusOverride : userStatusFilter;
        const res = await getAdminUsers({
          search: activeSearch.trim() || undefined,
          status: activeStatus !== 'all' ? activeStatus : undefined,
        });
        setUsersList(res.data || []);
        if (res.counts) setUserCounts(res.counts);
      } catch (err) {
        setAlert({ type: 'error', message: err.message || 'Error loading registered users.' });
      } finally {
        setUsersLoading(false);
      }
    },
    [isAdmin, userSearch, userStatusFilter],
  );

  const loadFleet = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCars({
        status: statusFilter,
        category: categoryFilter,
        search: search.trim(),
      });
      setCars(data);
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Error loading cars.' });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, categoryFilter, search]);

  const loadGestionnaires = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingGestionnaires(true);
    try {
      const data = await getGestionnaires({ search: gestSearch.trim() });
      setGestionnaires(data);
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Error loading gestionnaires.' });
    } finally {
      setLoadingGestionnaires(false);
    }
  }, [isAdmin, gestSearch]);

  const loadReservations = useCallback(async () => {
    setResLoading(true);
    try {
      const res = await getReservations({
        status: resFilter !== 'all' ? resFilter : undefined,
        search: resSearch.trim() || undefined,
      });
      setReservations(res.data || []);
      if (res.counts) setResCounts(res.counts);
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Error loading reservations.' });
    } finally {
      setResLoading(false);
    }
  }, [resFilter, resSearch]);

  useEffect(() => {
    loadMessages();
  }, [msgFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const timer = setTimeout(() => {
      loadMessages(msgFilter, msgSearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [msgSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isAdmin) loadUsers();
  }, [userStatusFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isAdmin) {
      const timer = setTimeout(() => {
        loadUsers(userSearch, userStatusFilter);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [userSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadFleet();
  }, [statusFilter, categoryFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isAdmin) loadGestionnaires();
  }, [gestSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadReservations();
  }, [resFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  // Message Handlers
  const handleInspectMessage = async (msg) => {
    setSelectedMsgForInspection(msg);
    setReplyText(msg.admin_reply || '');
    if (msg.status === 'unread') {
      try {
        await updateContactMessageStatus(msg.id, { status: 'read' });
        setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m)));
        setMsgCounts((prev) => ({
          ...prev,
          unread: Math.max(0, prev.unread - 1),
          read: prev.read + 1,
        }));
        setSelectedMsgForInspection((prev) => (prev ? { ...prev, status: 'read' } : prev));
      } catch (err) {
        console.error('Failed to mark message as read:', err);
      }
    }
  };

  const handleSendReply = async () => {
    if (!selectedMsgForInspection || !replyText.trim()) return;
    setMsgActionLoading(true);
    try {
      await updateContactMessageStatus(selectedMsgForInspection.id, {
        admin_reply: replyText.trim(),
        user_id: user?.id || null,
        replied_by: user?.id || null,
        status: 'replied',
      });
      setAlert({
        type: 'success',
        message: `Inquiry #${selectedMsgForInspection.id} from ${selectedMsgForInspection.name} marked as Replied. Response recorded in concierge log.`,
      });
      setSelectedMsgForInspection(null);
      setReplyText('');
      await loadMessages();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to submit reply.' });
    } finally {
      setMsgActionLoading(false);
    }
  };

  const handleDeleteMessage = async (msg) => {
    if (!window.confirm(`Are you sure you want to delete inquiry #${msg.id} from ${msg.name}?`)) {
      return;
    }
    try {
      await deleteContactMessage(msg.id);
      setAlert({ type: 'success', message: `Inquiry #${msg.id} permanently deleted.` });
      if (selectedMsgForInspection?.id === msg.id) {
        setSelectedMsgForInspection(null);
      }
      await loadMessages();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to delete inquiry.' });
    }
  };

  // User Status Handler
  const handleToggleUserStatus = async (targetUser) => {
    if (!isAdmin || !targetUser) return;
    const nextStatus = !targetUser.is_active;
    setUserActionLoadingId(targetUser.id);
    try {
      await toggleUserStatus(targetUser.id, nextStatus);
      setAlert({
        type: 'success',
        message: `Account for ${targetUser.name} (${targetUser.email}) has been ${nextStatus ? 'activated' : 'deactivated'} successfully.`,
      });
      setUserToToggleStatus(null);
      await loadUsers();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Could not update user account status.' });
    } finally {
      setUserActionLoadingId(null);
    }
  };

  // Reservation Handlers
  const handleOpenApprovalModal = (reservation) => {
    const startDay = reservation.start_date ? String(reservation.start_date).split('T')[0] : '';
    const location = reservation.pickup_location || 'Boulevard de la Corniche, Marina Bay, Agency Hub';
    const total = Number(reservation.total_price || 0).toFixed(2);

    setApprovalModalRes(reservation);
    setApprovalPickupDate(startDay);
    setApprovalPickupTime('10:00');
    setApprovalPickupLocation(location);
    setApprovalMessageText(
      `Your reservation has been verified and approved. Please come to ${location} on ${startDay || 'your pickup date'} at 10:00 with your original driver's license and national ID/passport to pay $${total} directly at the desk and pick up your vehicle.`,
    );
  };

  const handleConfirmApproval = async (e) => {
    e.preventDefault();
    if (!approvalModalRes) return;
    setStatusActionLoading(true);
    try {
      const appointmentStr = [approvalPickupDate, approvalPickupTime].filter(Boolean).join(' at ');
      await updateReservationStatus(approvalModalRes.id, {
        status: 'confirmed',
        pickup_appointment: appointmentStr,
        pickup_location: approvalPickupLocation.trim() || approvalModalRes.pickup_location,
        admin_message:
          approvalMessageText.trim() ||
          `Your reservation is approved. Please arrive on ${appointmentStr} at ${approvalPickupLocation} to pay directly and collect your keys.`,
      });
      setAlert({
        type: 'success',
        message: `Reservation #${approvalModalRes.id} approved! Pickup schedule and direct payment instructions sent to ${approvalModalRes.driver_name || 'client'}.`,
      });
      setApprovalModalRes(null);
      setSelectedResForInspection(null);
      await loadReservations();
      await loadFleet();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to approve reservation.' });
    } finally {
      setStatusActionLoading(false);
    }
  };

  const handleRejectReservation = async (e) => {
    e.preventDefault();
    if (!issueModalRes) return;
    setStatusActionLoading(true);
    try {
      await updateReservationStatus(issueModalRes.id, {
        status: 'rejected',
        admin_message:
          issueMessageText.trim() ||
          'Driver documentation or credentials issue detected. Please check credentials in your profile.',
      });
      setAlert({
        type: 'success',
        message: `Reservation #${issueModalRes.id} marked as Action Required. Feedback message dispatched to client.`,
      });
      setIssueModalRes(null);
      setIssueMessageText('');
      setSelectedReasonKey('');
      setSelectedResForInspection(null);
      await loadReservations();
      await loadFleet();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to report issue.' });
    } finally {
      setStatusActionLoading(false);
    }
  };

  const handleCompleteReservation = async (reservation) => {
    setStatusActionLoading(true);
    try {
      await updateReservationStatus(reservation.id, {
        status: 'completed',
        admin_message: 'Vehicle returned and checked in successfully.',
      });
      setAlert({
        type: 'success',
        message: `Rental #${reservation.id} completed! Vehicle ${reservation.car?.brand || ''} ${reservation.car?.model || ''} has been automatically returned to "Available".`,
      });
      setSelectedResForInspection(null);
      await loadReservations();
      await loadFleet();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to complete rental.' });
    } finally {
      setStatusActionLoading(false);
    }
  };

  const handleUpdatePaymentStatus = async (resId, payload) => {
    try {
      setStatusActionLoading(true);
      const res = await updateRentalPaymentStatus(resId, payload);
      setAlert({
        type: payload.payment_status === 'paid' ? 'success' : 'info',
        message:
          payload.payment_status === 'paid'
            ? `Reservation #${resId} marked as Paid (Showroom Settlement).`
            : `Reservation #${resId} reset to Unpaid.`,
      });
      setSelectedResForInspection(res.data);
      await loadReservations();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to update payment status.' });
    } finally {
      setStatusActionLoading(false);
    }
  };

  // Car CRUD Handlers
  const handleOpenAddCar = () => {
    setModalMode('add');
    setCurrentCarId(null);
    setFormData({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      category: 'Sports',
      license_plate: '',
      daily_rate: '',
      fuel_type: 'Petrol',
      transmission: 'Automatic',
      seating_capacity: 2,
      horsepower: '',
      status: 'available',
    });
    setSelectedFile(null);
    setImagePreview(null);
    setImagePreset('/react/assets/luxury_coastal_car.jpg');
    setIsModalOpen(true);
  };

  const handleOpenEditCar = (car) => {
    setModalMode('edit');
    setCurrentCarId(car.id);
    setFormData({
      brand: car.brand || '',
      model: car.model || '',
      year: car.year || new Date().getFullYear(),
      category: car.category || 'Sports',
      license_plate: car.license_plate || '',
      daily_rate: car.daily_rate || '',
      fuel_type: car.fuel_type || 'Petrol',
      transmission: car.transmission || 'Automatic',
      seating_capacity: car.seating_capacity || 2,
      horsepower: car.horsepower || '',
      status: car.status || 'available',
    });
    setSelectedFile(null);
    setImagePreview(car.image || null);
    setImagePreset('');
    setIsModalOpen(true);
  };

  const handleCarFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCarFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
      setImagePreset('');
    }
  };

  const handleSelectCarPreset = (presetUrl) => {
    setSelectedFile(null);
    setImagePreview(presetUrl);
    setImagePreset(presetUrl);
  };

  const handleSaveCar = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAlert(null);

    try {
      const payload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== undefined) {
          payload.append(key, formData[key]);
        }
      });

      if (selectedFile) {
        payload.append('image', selectedFile);
      } else if (imagePreset) {
        payload.append('image_preset', imagePreset);
      }

      if (modalMode === 'add') {
        const res = await createCar(payload);
        setAlert({ type: 'success', message: res.message || 'Vehicle added to fleet successfully!' });
      } else {
        const res = await updateCar(currentCarId, payload);
        setAlert({ type: 'success', message: res.message || 'Vehicle updated successfully!' });
      }

      setIsModalOpen(false);
      loadFleet();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to save vehicle.' });
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDeleteCar = async () => {
    if (!carToDelete) return;
    if (carToDelete.status === 'rented') {
      setAlert({ type: 'error', message: 'Action blocked: Cannot delete a car that is currently rented.' });
      setCarToDelete(null);
      return;
    }
    try {
      const res = await deleteCar(carToDelete.id);
      setAlert({ type: 'success', message: res.message || 'Car deleted successfully.' });
      setCarToDelete(null);
      loadFleet();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Error deleting car.' });
      setCarToDelete(null);
    }
  };

  // Gestionnaires CRUD Handlers
  const handleOpenAddGest = () => {
    setGestModalMode('add');
    setCurrentGestId(null);
    setGestFormData({ name: '', email: '', password: '' });
    setIsGestModalOpen(true);
  };

  const handleOpenEditGest = (gest) => {
    setGestModalMode('edit');
    setCurrentGestId(gest.id);
    setGestFormData({ name: gest.name, email: gest.email, password: '' });
    setIsGestModalOpen(true);
  };

  const handleGestFormChange = (e) => {
    const { name, value } = e.target;
    setGestFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveGest = async (e) => {
    e.preventDefault();
    setGestSubmitting(true);
    setAlert(null);

    try {
      if (gestModalMode === 'add') {
        const res = await createGestionnaire(gestFormData);
        setAlert({ type: 'success', message: res.message || 'Gestionnaire account created successfully!' });
      } else {
        const res = await updateGestionnaire(currentGestId, gestFormData);
        setAlert({ type: 'success', message: res.message || 'Gestionnaire account updated successfully!' });
      }
      setIsGestModalOpen(false);
      loadGestionnaires();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Failed to save gestionnaire account.' });
    } finally {
      setGestSubmitting(false);
    }
  };

  const confirmDeleteGest = async () => {
    if (!gestToDelete) return;
    try {
      const res = await deleteGestionnaire(gestToDelete.id);
      setAlert({ type: 'success', message: res.message || 'Gestionnaire account removed successfully.' });
      setGestToDelete(null);
      loadGestionnaires();
    } catch (err) {
      setAlert({ type: 'error', message: err.message || 'Error removing gestionnaire account.' });
      setGestToDelete(null);
    }
  };

  const tabTitle =
    activeTab === 'reservations'
      ? 'Reservations & Driver Verification'
      : activeTab === 'messages'
        ? 'Client Messages & Concierge Inquiries'
        : activeTab === 'gestionnaires'
          ? 'Staff & Gestionnaires Directory'
          : activeTab === 'users'
            ? 'Registered Users & Client Accounts'
            : 'Fleet Management Hub';

  return (
    <div className="admin-hub">
      {/* Top Navigation Bar */}
      <header className="admin-nav">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <IconShield size={20} />
          </div>
          <div className="admin-title-group">
            <div className="admin-kicker">
              <span className="admin-kicker-dot"></span>
              <span>
                {isAdmin
                  ? 'Super Admin Console • Executive Administration'
                  : 'Fleet Operations Console • Private Desk'}
              </span>
            </div>
            <h1>{tabTitle}</h1>
          </div>
        </div>

        <div className="admin-user-profile">
          {onBackToFleet && (
            <button
              type="button"
              style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                padding: '7px 16px',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                marginRight: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onClick={onBackToFleet}
            >
              <IconArrowLeft size={13} />
              <span>Public Showcase</span>
            </button>
          )}
          <span className="admin-badge-pill">
            <span>{isAdmin ? 'Super Admin' : 'Gestionnaire'}</span>
            <span>•</span>
            <span>{user?.name || 'Administrator'}</span>
          </span>
          <button type="button" className="logout-pill-btn" onClick={onLogout}>
            Sign Out
          </button>
        </div>
      </header>

      {/* Global Feedback Alert */}
      {alert && (
        <div className={`admin-alert ${alert.type === 'error' ? 'admin-alert-error' : 'admin-alert-success'}`}>
          <span>
            {alert.type === 'error' ? 'Notice:' : 'Success:'} {alert.message}
          </span>
          <button
            type="button"
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: 'inherit' }}
            onClick={() => setAlert(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Tab Switcher */}
      <nav className="admin-tabs-nav">
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'reservations' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('reservations');
            loadReservations();
          }}
        >
          <IconCalendar size={15} />
          <span>Reservations &amp; Review</span>
          <span
            className="admin-tab-count"
            style={{
              background: resCounts.pending > 0 ? '#f59e0b' : undefined,
              color: resCounts.pending > 0 ? '#ffffff' : undefined,
            }}
          >
            {resCounts.pending > 0 ? `${resCounts.pending} Pending` : reservations.length}
          </span>
        </button>

        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('messages');
            loadMessages();
          }}
        >
          <IconMail size={15} />
          <span>Client Messages</span>
          <span
            className="admin-tab-count"
            style={{
              background: msgCounts.unread > 0 ? '#ef4444' : undefined,
              color: msgCounts.unread > 0 ? '#ffffff' : undefined,
              fontWeight: msgCounts.unread > 0 ? 800 : undefined,
            }}
          >
            {msgCounts.unread > 0 ? `${msgCounts.unread} unread` : messages.length}
          </span>
        </button>

        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'fleet' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('fleet');
            loadFleet();
          }}
        >
          <IconCar size={15} />
          <span>Fleet Inventory</span>
          <span className="admin-tab-count">{cars.length}</span>
        </button>

        {isAdmin && (
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'gestionnaires' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('gestionnaires');
              loadGestionnaires();
            }}
          >
            <IconStaff size={15} />
            <span>Staff &amp; Gestionnaires</span>
            <span className="admin-tab-count">{gestionnaires.length}</span>
          </button>
        )}

        {isAdmin && (
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('users');
              loadUsers();
            }}
          >
            <IconUser size={15} />
            <span>Users</span>
            <span className="admin-tab-count">{userCounts.total || usersList.length}</span>
          </button>
        )}
      </nav>

      {/* Active Tab Content */}
      {activeTab === 'reservations' && (
        <ReservationsTab
          reservations={reservations}
          resLoading={resLoading}
          resFilter={resFilter}
          setResFilter={setResFilter}
          resSearch={resSearch}
          setResSearch={setResSearch}
          resCounts={resCounts}
          statusActionLoading={statusActionLoading}
          onSearchSubmit={(e) => {
            e.preventDefault();
            loadReservations();
          }}
          onInspect={setSelectedResForInspection}
          onAccept={handleOpenApprovalModal}
          onReportIssue={(res) => {
            setIssueModalRes(res);
            setIssueMessageText('');
          }}
          onComplete={handleCompleteReservation}
        />
      )}

      {isAdmin && activeTab === 'gestionnaires' && (
        <GestionnairesTab
          gestionnaires={gestionnaires}
          loadingGestionnaires={loadingGestionnaires}
          gestSearch={gestSearch}
          setGestSearch={setGestSearch}
          onSearchSubmit={(e) => {
            e.preventDefault();
            loadGestionnaires();
          }}
          onOpenAdd={handleOpenAddGest}
          onOpenEdit={handleOpenEditGest}
          onRequestDelete={setGestToDelete}
        />
      )}

      {isAdmin && activeTab === 'users' && (
        <UsersTab
          usersList={usersList}
          usersLoading={usersLoading}
          userSearch={userSearch}
          setUserSearch={setUserSearch}
          userStatusFilter={userStatusFilter}
          setUserStatusFilter={setUserStatusFilter}
          userCounts={userCounts}
          userActionLoadingId={userActionLoadingId}
          onReloadUsers={() => loadUsers()}
          onActivateUser={handleToggleUserStatus}
          onRequestDeactivateUser={setUserToToggleStatus}
        />
      )}

      {activeTab === 'fleet' && (
        <FleetTab
          cars={cars}
          loading={loading}
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          onSearchSubmit={(e) => {
            e.preventDefault();
            loadFleet();
          }}
          onOpenAdd={handleOpenAddCar}
          onOpenEdit={handleOpenEditCar}
          onRequestDelete={setCarToDelete}
        />
      )}

      {activeTab === 'messages' && (
        <MessagesTab
          messages={messages}
          messagesLoading={messagesLoading}
          msgFilter={msgFilter}
          setMsgFilter={setMsgFilter}
          msgSearch={msgSearch}
          setMsgSearch={setMsgSearch}
          msgCounts={msgCounts}
          onLoadMessages={loadMessages}
          onInspectMessage={handleInspectMessage}
          onDeleteMessage={handleDeleteMessage}
        />
      )}

      {/* Modals */}
      <GestionnaireFormModal
        isOpen={isGestModalOpen}
        mode={gestModalMode}
        formData={gestFormData}
        submitting={gestSubmitting}
        onClose={() => setIsGestModalOpen(false)}
        onChange={handleGestFormChange}
        onSubmit={handleSaveGest}
      />

      <ConfirmActionModal
        isOpen={Boolean(gestToDelete)}
        variant="warning"
        title="Remove Gestionnaire?"
        message={
          gestToDelete && (
            <>
              Are you sure you want to deactivate <strong style={{ color: '#0f172a' }}>{gestToDelete.name}</strong> (
              {gestToDelete.email})? They will no longer have access to manage the fleet.
            </>
          )
        }
        confirmLabel="Confirm Removal"
        onClose={() => setGestToDelete(null)}
        onConfirm={confirmDeleteGest}
      />

      <CarFormModal
        isOpen={isModalOpen}
        modalMode={modalMode}
        formData={formData}
        imagePreview={imagePreview}
        submitting={submitting}
        onClose={() => setIsModalOpen(false)}
        onChange={handleCarFormChange}
        onFileChange={handleCarFileChange}
        onSelectPreset={handleSelectCarPreset}
        onClearImage={() => {
          setSelectedFile(null);
          setImagePreview(null);
          setImagePreset('');
        }}
        onSubmit={handleSaveCar}
      />

      <ConfirmActionModal
        isOpen={Boolean(carToDelete)}
        variant="danger"
        title={carToDelete ? `Remove ${carToDelete.brand} ${carToDelete.model}?` : ''}
        message={
          carToDelete && (
            <>
              Are you sure you want to remove vehicle with license plate{' '}
              <strong style={{ color: '#0f172a' }}>{carToDelete.license_plate}</strong> from the fleet? This action
              cannot be reversed.
            </>
          )
        }
        warningBox={
          carToDelete?.status === 'rented'
            ? 'Action Blocked: This vehicle is currently chartered by a client and cannot be removed.'
            : null
        }
        confirmLabel="Confirm Delete"
        confirmDisabled={carToDelete?.status === 'rented'}
        onClose={() => setCarToDelete(null)}
        onConfirm={confirmDeleteCar}
      />

      <ReservationInspectModal
        reservation={selectedResForInspection}
        statusActionLoading={statusActionLoading}
        onClose={() => setSelectedResForInspection(null)}
        onUpdatePaymentStatus={handleUpdatePaymentStatus}
        onOpenIssueModal={(res) => {
          setIssueModalRes(res);
          setIssueMessageText('');
        }}
        onAcceptReservation={handleOpenApprovalModal}
        onCompleteReservation={handleCompleteReservation}
      />

      <ApprovalComposerModal
        reservation={approvalModalRes}
        pickupDate={approvalPickupDate}
        setPickupDate={setApprovalPickupDate}
        pickupTime={approvalPickupTime}
        setPickupTime={setApprovalPickupTime}
        pickupLocation={approvalPickupLocation}
        setPickupLocation={setApprovalPickupLocation}
        approvalMessage={approvalMessageText}
        setApprovalMessage={setApprovalMessageText}
        statusActionLoading={statusActionLoading}
        onClose={() => setApprovalModalRes(null)}
        onSubmit={handleConfirmApproval}
      />

      <IssueComposerModal
        reservation={issueModalRes}
        issueMessageText={issueMessageText}
        setIssueMessageText={setIssueMessageText}
        selectedReasonKey={selectedReasonKey}
        setSelectedReasonKey={setSelectedReasonKey}
        statusActionLoading={statusActionLoading}
        onClose={() => {
          setIssueModalRes(null);
          setSelectedReasonKey('');
        }}
        onSubmit={handleRejectReservation}
      />

      <MessageInspectModal
        message={selectedMsgForInspection}
        replyText={replyText}
        setReplyText={setReplyText}
        msgActionLoading={msgActionLoading}
        onClose={() => setSelectedMsgForInspection(null)}
        onDelete={handleDeleteMessage}
        onSendReply={handleSendReply}
      />

      <ConfirmActionModal
        isOpen={Boolean(userToToggleStatus)}
        variant="deactivate"
        title="Deactivate User Account"
        message={
          userToToggleStatus && (
            <>
              Are you sure you want to deactivate the account for{' '}
              <strong style={{ color: '#0f172a' }}>{userToToggleStatus.name}</strong> ({userToToggleStatus.email})?
            </>
          )
        }
        noticeBox="Deactivating this account will immediately revoke login access and prevent them from submitting new vehicle reservations. You can reactivate their account at any time."
        confirmLabel={userActionLoadingId === userToToggleStatus?.id ? 'Deactivating...' : 'Confirm Deactivation'}
        confirmDisabled={userActionLoadingId === userToToggleStatus?.id}
        onClose={() => setUserToToggleStatus(null)}
        onConfirm={() => handleToggleUserStatus(userToToggleStatus)}
      />
    </div>
  );
}

export default AdminDashboard;
