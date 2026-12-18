import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginVisual from '../components/LoginVisual';
import { registerUser } from '../services/authService';
import './LoginPage.css';
import './RegisterPage.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegistration(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 3) {
    errors.name = 'Name must be at least 3 characters.';
  }

  const age = Number(values.age);
  if (!values.age || !Number.isFinite(age) || age < 15) {
    errors.age = 'Age must be at least 15.';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password || values.password.length < 4) {
    errors.password = 'Password must be at least 4 characters.';
  }

  const height = Number(values.height);
  if (!values.height || !Number.isFinite(height) || height < 100) {
    errors.height = 'Height must be at least 100 cm.';
  }

  const weight = Number(values.weight);
  if (!values.weight || !Number.isFinite(weight) || weight < 30) {
    errors.weight = 'Weight must be at least 30 kg.';
  }

  return errors;
}

function RegisterPage() {
  const pageRef = useRef(null);
  const rafRef = useRef(null);
  const redirectTimerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);
  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    password: '',
    height: '',
    weight: '',
    role: 'user',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handlePointerMove = (event) => {
    const el = pageRef.current;
    if (!el) return;
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;

      el.style.setProperty('--rx', `${(-y * 4.5).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(x * 5.5).toFixed(2)}deg`);
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = pageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateRegistration(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus(null);
      return;
    }

    setFieldErrors({});
    setStatus(null);
    setIsLoading(true);

    try {
      const res = await registerUser(form);
      setStatus({
        type: 'success',
        message: `${res.message}! Redirecting to sign in...`,
      });
      redirectTimerRef.current = setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1100);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Registration failed. Please try again.',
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

      <section className="login-card register-card" aria-label="Nutrify Registration">
        <div className="login-card__sheen" aria-hidden="true" />
        <div className="login-card__form-pane register-card__form-pane">
          <header className="login-brand">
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
            <div className="login-brand__text">
              <span className="login-brand__name">Nutrify</span>
              <span className="login-brand__tag">Nutrition Tracker</span>
            </div>
          </header>

          <div className="register-form-wrapper">
            <div className="login-heading">
              <h1 className="login-heading__title">Create your account</h1>
              <p className="login-heading__subtitle">
                Start tracking your daily meals and nutritional intake.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="register-row">
                <div className="login-field">
                  <label className="login-field__label" htmlFor="reg-name">
                    Full name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="Min 3 characters"
                    value={form.name}
                    onChange={handleChange('name')}
                    disabled={isLoading}
                    className={`login-field__input${
                      fieldErrors.name ? ' login-field__input--error' : ''
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="login-field__error" role="alert">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="login-field">
                  <label className="login-field__label" htmlFor="reg-age">
                    Age
                  </label>
                  <input
                    id="reg-age"
                    type="number"
                    min="15"
                    placeholder="15+"
                    value={form.age}
                    onChange={handleChange('age')}
                    disabled={isLoading}
                    className={`login-field__input${
                      fieldErrors.age ? ' login-field__input--error' : ''
                    }`}
                  />
                  {fieldErrors.age && (
                    <p className="login-field__error" role="alert">
                      {fieldErrors.age}
                    </p>
                  )}
                </div>
              </div>

              <div className="login-field">
                <label className="login-field__label" htmlFor="reg-email">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange('email')}
                  disabled={isLoading}
                  className={`login-field__input${
                    fieldErrors.email ? ' login-field__input--error' : ''
                  }`}
                />
                {fieldErrors.email && (
                  <p className="login-field__error" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="login-field">
                <label className="login-field__label" htmlFor="reg-password">
                  Password
                </label>
                <div className="login-field__password-wrap">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange('password')}
                    disabled={isLoading}
                    className={`login-field__input login-field__input--password${
                      fieldErrors.password ? ' login-field__input--error' : ''
                    }`}
                  />
                  <button
                    type="button"
                    className="login-field__toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="login-field__error" role="alert">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <div className="register-row register-row--three">
                <div className="login-field">
                  <label className="login-field__label" htmlFor="reg-height">
                    Height (cm)
                  </label>
                  <input
                    id="reg-height"
                    type="number"
                    min="100"
                    placeholder="100+"
                    value={form.height}
                    onChange={handleChange('height')}
                    disabled={isLoading}
                    className={`login-field__input${
                      fieldErrors.height ? ' login-field__input--error' : ''
                    }`}
                  />
                  {fieldErrors.height && (
                    <p className="login-field__error" role="alert">
                      {fieldErrors.height}
                    </p>
                  )}
                </div>

                <div className="login-field">
                  <label className="login-field__label" htmlFor="reg-weight">
                    Weight (kg)
                  </label>
                  <input
                    id="reg-weight"
                    type="number"
                    min="30"
                    placeholder="30+"
                    value={form.weight}
                    onChange={handleChange('weight')}
                    disabled={isLoading}
                    className={`login-field__input${
                      fieldErrors.weight ? ' login-field__input--error' : ''
                    }`}
                  />
                  {fieldErrors.weight && (
                    <p className="login-field__error" role="alert">
                      {fieldErrors.weight}
                    </p>
                  )}
                </div>

                <div className="login-field">
                  <label className="login-field__label" htmlFor="reg-role">
                    Role
                  </label>
                  <select
                    id="reg-role"
                    value={form.role}
                    onChange={handleChange('role')}
                    disabled={isLoading}
                    className="login-field__input"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              {status && (
                <div
                  className={`login-status login-status--${status.type}`}
                  role="alert"
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={isLoading}
              >
                {isLoading ? 'Creating account...' : 'Create account'}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?{' '}
              <Link to="/login" className="auth-switch__link">
                Log in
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

export default RegisterPage;
