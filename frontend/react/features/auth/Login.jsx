import { useState } from 'react';
import { loginUser } from '../../api/authApi';
import { IconArrowRight } from '../../components/common/Icons';
import AuthBrandPanel from './AuthBrandPanel';
import '../../styles/auth.css';

function Login({ onLoginSuccess, onSwitchToRegister, onBackToFleet }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});
    setSuccessMsg('');
    setLoading(true);

    try {
      const data = await loginUser({ email, password });
      setSuccessMsg(data.message || 'Login successful!');
      if (data.user) {
        setTimeout(() => {
          onLoginSuccess(data.user);
        }, 500);
      }
    } catch (err) {
      if (err.errors) {
        setFieldErrors(err.errors);
      }
      setErrorMsg(err.message || 'Invalid credentials. Please verify your email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card-split">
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
          <h2>Welcome back, Driver</h2>
          <p>Please enter your credentials to manage active journeys, digital keys, and rapid billing.</p>
        </div>

        {/* Social Auth Buttons */}
        <div className="social-auth-grid">
          <button
            type="button"
            className="social-button"
            onClick={() => setErrorMsg('Google Sign-In is configured for production SSO.')}
          >
            <svg className="social-icon-svg" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Google</span>
          </button>

          <button
            type="button"
            className="social-button"
            onClick={() => setErrorMsg('Apple ID authentication is configured for production SSO.')}
          >
            <svg className="social-icon-svg" viewBox="0 0 24 24" fill="#000000">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.36c.64-.78 1.08-1.86.96-2.94-1 .04-2.13.66-2.77 1.41-.57.66-1.07 1.76-.94 2.81 1.11.09 2.17-.58 2.75-1.28z" />
            </svg>
            <span>Apple ID</span>
          </button>
        </div>

        {/* Divider */}
        <div className="auth-divider">
          <div className="divider-line"></div>
          <div className="divider-text">Or with credentials</div>
          <div className="divider-line"></div>
        </div>

        {/* Alert messages */}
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
          {/* Email Address */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="login-email">Email Address</label>
              <span className="protected-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                </svg>
                <span>Protected</span>
              </span>
            </div>
            <div className="input-wrapper">
              <span className="field-icon-left">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </span>
              <input
                id="login-email"
                type="email"
                placeholder="alex.chen@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: null }));
                }}
                required
              />
            </div>
            {fieldErrors.email && <span className="error-text">{fieldErrors.email[0]}</span>}
          </div>

          {/* Master Password */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="login-password">Master Password</label>
              <a
                href="#forgot"
                className="forgot-link"
                onClick={(e) => {
                  e.preventDefault();
                  setErrorMsg('Password recovery instructions sent to your email address.');
                }}
              >
                Forgot password?
              </a>
            </div>
            <div className="input-wrapper has-toggle">
              <span className="field-icon-left">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                </svg>
              </span>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your security password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: null }));
                }}
                required
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                  </svg>
                )}
              </button>
            </div>
            {fieldErrors.password && <span className="error-text">{fieldErrors.password[0]}</span>}
          </div>

          {/* Remember device & SSL indicator */}
          <div className="security-row">
            <label className="remember-wrapper">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
              />
              <span>Remember this device</span>
            </label>

            <span className="ssl-indicator">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
              </svg>
              <span>256-bit SSL Session</span>
            </span>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-drive-btn" disabled={loading}>
            <span>{loading ? 'Authenticating...' : 'Sign In to Drive'}</span>
            <IconArrowRight size={15} />
          </button>
        </form>

        {/* Passwordless OTP */}
        <button
          type="button"
          className="otp-action"
          onClick={() => setErrorMsg('OTP verification sent! Check your registered mobile SMS.')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
          <span>Send a passwordless one-time verification code</span>
        </button>

        {/* Registration link */}
        <div className="switch-signup">
          Don&apos;t have an account?
          <button type="button" className="signup-link-btn" onClick={onSwitchToRegister}>
            Sign up for free (under 2 mins)
          </button>
        </div>

        <p className="legal-note">
          By authenticating, you agree to our Digital Key Protocol, Terms of Service, and
          Telematics Privacy Policy.
        </p>
      </div>
    </div>
  );
}

export default Login;
