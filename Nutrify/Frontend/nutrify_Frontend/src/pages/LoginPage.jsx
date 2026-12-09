import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginVisual from '../components/LoginVisual';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/authService';
import './LoginPage.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCredentials({ email, password }) {
  const errors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

function NutrifyMark() {
  return (
    <svg
      className="login-brand__icon"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="8" fill="#1B4332" />
      <path
        d="M20.5 7.5C15.5 7.5 11.2 9.8 9.3 13.9C8.2 16.3 8.4 18.8 9.2 20.5C11.1 20.8 13.8 20.5 16.1 19C19.6 16.7 20.7 12.1 20.5 7.5Z"
        fill="#D9ED92"
      />
      <path
        d="M8.5 20.5C10.8 16.8 13.9 13.9 18 11.5"
        stroke="#1B4332"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LoginPage() {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const { setSessionToken } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handlePointerMove = (event) => {
    const el = pageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty('--rx', `${(-y * 5.5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 6.5).toFixed(2)}deg`);
    el.style.setProperty('--px', `${(x * 18).toFixed(1)}px`);
    el.style.setProperty('--py', `${(y * 18).toFixed(1)}px`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = pageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '50%');
  };

  const handleEmailChange = (event) => {
    const value = event.target.value;
    setEmail(value);
    if (fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: '' }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: '' }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateCredentials({ email, password });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus(null);
      return;
    }

    setFieldErrors({});
    setStatus(null);
    setIsLoading(true);

    try {
      const result = await loginUser({ email, password });
      setSessionToken(result.token);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to sign in. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main
      className="login-page"
      ref={pageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <div className="login-backdrop" aria-hidden="true">
        <div className="bg-orb bg-orb--top-left" />
        <div className="bg-orb bg-orb--bottom-right" />
        <div className="bg-orb bg-orb--mid-left" />
      </div>

      <section className="login-card" aria-label="Nutrify Login">
        <div className="login-card__sheen" aria-hidden="true" />

        <div className="login-card__form-pane">
          <header className="login-brand">
            <NutrifyMark />
            <div className="login-brand__text">
              <span className="login-brand__name">Nutrify</span>
              <span className="login-brand__tag">Nutrition Tracker</span>
            </div>
          </header>

          <div className="login-form-wrapper">
            <div className="login-heading">
              <h1 className="login-heading__title">Welcome back!</h1>
              <p className="login-heading__subtitle">
                Your nutrition journey continues here. Sign in to track your daily nutrition.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="login-field">
                <label className="login-field__label" htmlFor="login-email">
                  Email address
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={handleEmailChange}
                  disabled={isLoading}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
                  className={`login-field__input${
                    fieldErrors.email ? ' login-field__input--error' : ''
                  }`}
                />
                {fieldErrors.email && (
                  <p id="login-email-error" className="login-field__error" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="login-field">
                <label className="login-field__label" htmlFor="login-password">
                  Password
                </label>
                <div className="login-field__password-wrap">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={handlePasswordChange}
                    disabled={isLoading}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={
                      fieldErrors.password ? 'login-password-error' : undefined
                    }
                    className={`login-field__input login-field__input--password${
                      fieldErrors.password ? ' login-field__input--error' : ''
                    }`}
                  />
                  <button
                    type="button"
                    className="login-field__toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    disabled={isLoading}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>
                </div>
                {fieldErrors.password && (
                  <p id="login-password-error" className="login-field__error" role="alert">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {status && (
                <div
                  className={`login-status login-status--${status.type}`}
                  role="alert"
                  aria-live="polite"
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="login-submit__loading">
                    <span className="login-submit__spinner" aria-hidden="true" />
                    Logging in...
                  </span>
                ) : (
                  'Log in'
                )}
              </button>
            </form>

            <p className="auth-switch">
              New to Nutrify?{' '}
              <Link to="/register" className="auth-switch__link">
                Create an account
              </Link>
            </p>
          </div>

          <footer className="login-footer">
            <span>&copy; {new Date().getFullYear()} Nutrify. Eat mindfully, track daily.</span>
          </footer>
        </div>

        <div className="login-card__visual-pane">
          <LoginVisual />
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
