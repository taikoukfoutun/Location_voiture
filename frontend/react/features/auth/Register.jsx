import { useState } from 'react';
import { registerUser } from '../../api/authApi';
import { IconArrowRight } from '../../components/common/Icons';
import AuthBrandPanel from './AuthBrandPanel';
import '../../styles/auth.css';

function Register({ onRegisterSuccess, onSwitchToLogin, onBackToFleet }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});
    setSuccessMsg('');
    setLoading(true);

    try {
      const data = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        passwordConfirmation: formData.password_confirmation,
      });

      setSuccessMsg(data.message || 'Account created successfully!');
      if (data.user) {
        setTimeout(() => {
          onRegisterSuccess(data.user);
        }, 500);
      }
    } catch (err) {
      if (err.errors) {
        setFieldErrors(err.errors);
      }
      setErrorMsg(err.message || 'Registration failed. Please check your information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card-split auth-card-register">
      <AuthBrandPanel />

      <div className="form-panel">
        {onBackToFleet && (
          <button
            type="button"
            style={{
              alignSelf: 'flex-start',
              background: 'none',
              border: 'none',
              color: '#64748b',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 0',
            }}
            onClick={onBackToFleet}
          >
            ← Return to Fleet Showcase
          </button>
        )}

        <div className="form-header">
          <h2>Join Veloce Drive</h2>
          <p>Create your verified account in under 2 minutes and unlock our exclusive fleet.</p>
        </div>

        {errorMsg && (
          <div className="alert-banner alert-error">
            <span>Notice:</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="alert-banner alert-success">
            <span>Success:</span>
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <div className="input-wrapper">
              <input
                id="reg-name"
                name="name"
                type="text"
                placeholder="e.g. Alexandre Moreau"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.name && <span className="error-text">{fieldErrors.name[0]}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">Email Address</label>
            <div className="input-wrapper">
              <input
                id="reg-email"
                name="email"
                type="email"
                placeholder="client@private-office.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.email && <span className="error-text">{fieldErrors.email[0]}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <div className="input-wrapper">
              <input
                id="reg-password"
                name="password"
                type="password"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.password && <span className="error-text">{fieldErrors.password[0]}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <div className="input-wrapper">
              <input
                id="reg-confirm"
                name="password_confirmation"
                type="password"
                placeholder="Repeat your password"
                value={formData.password_confirmation}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.password_confirmation && (
              <span className="error-text">{fieldErrors.password_confirmation[0]}</span>
            )}
          </div>

          <button type="submit" className="submit-drive-btn" disabled={loading}>
            <span>{loading ? 'Creating Account...' : 'Complete Driver Registration'}</span>
            <IconArrowRight size={15} />
          </button>
        </form>

        <div className="switch-signup">
          Already have an account?
          <button type="button" className="signup-link-btn" onClick={onSwitchToLogin}>
            Sign In to Drive
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
