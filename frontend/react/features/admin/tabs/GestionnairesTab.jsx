import { IconEdit, IconSearch, IconStaff, IconTrash } from '../../../components/common/Icons';

export default function GestionnairesTab({
  gestionnaires,
  loadingGestionnaires,
  gestSearch,
  setGestSearch,
  onSearchSubmit,
  onOpenAdd,
  onOpenEdit,
  onRequestDelete,
}) {
  return (
    <div>
      {/* Toolbar for Gestionnaires */}
      <section className="toolbar-card">
        <div className="filter-group">
          <form onSubmit={onSearchSubmit} className="search-input-wrap">
            <span className="search-icon">
              <IconSearch size={15} />
            </span>
            <input
              type="text"
              placeholder="Search staff by name or email..."
              value={gestSearch}
              onChange={(e) => setGestSearch(e.target.value)}
            />
          </form>
        </div>

        <button type="button" className="add-car-btn" onClick={onOpenAdd}>
          <span>+ Add New Gestionnaire</span>
        </button>
      </section>

      {/* Gestionnaires Grid */}
      <div className="gestionnaires-grid">
        {loadingGestionnaires ? (
          <div className="loading-fleet-container">Loading gestionnaires staff directory...</div>
        ) : gestionnaires.length === 0 ? (
          <div className="empty-fleet-container">
            <div className="empty-fleet-icon">
              <IconStaff size={28} />
            </div>
            <h3>No Gestionnaires Registered</h3>
            <p>Create dedicated gestionnaire staff accounts to delegate vehicle management and fleet CRUD operations.</p>
            <button type="button" className="add-car-btn" onClick={onOpenAdd} style={{ margin: '0 auto' }}>
              <span>+ Add First Gestionnaire</span>
            </button>
          </div>
        ) : (
          gestionnaires.map((gest) => (
            <div key={gest.id} className="gest-card">
              <div>
                <div className="gest-header-row">
                  <div className="gest-avatar">
                    <span>{gest.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="gest-info">
                    <h3>{gest.name}</h3>
                    <p>{gest.email}</p>
                  </div>
                </div>

                <div className="gest-meta-box">
                  <span>
                    Role: <strong>Gestionnaire Flotte</strong>
                  </span>
                  <span>ID #{gest.id}</span>
                </div>
              </div>

              <div className="gest-actions-row">
                <button type="button" className="action-edit-btn" onClick={() => onOpenEdit(gest)}>
                  <IconEdit size={13} />
                  <span>Edit Staff</span>
                </button>
                <button type="button" className="action-delete-btn" onClick={() => onRequestDelete(gest)}>
                  <IconTrash size={13} />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
