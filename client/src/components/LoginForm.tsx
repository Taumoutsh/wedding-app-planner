import { useState } from 'react';
import { authApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../i18n/useTranslation';
import { ThemeToggle } from './ThemeToggle';

export const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authApi.login({ username, password });
      login(response.data.token, response.data.user);
    } catch (err: any) {
      setError(err.response?.data?.message || t('loginForm.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blush px-4 py-20">
      <ThemeToggle className="absolute right-4 top-4" />
      <div className="w-full max-w-md rounded-3xl bg-card p-6 sm:p-9">
        <svg viewBox="0 0 64 42" className="mx-auto mb-5 h-20" fill="none" strokeWidth={4} aria-hidden="true">
          <circle cx="22" cy="21" r="17" className="stroke-wine" />
          <circle cx="42" cy="21" r="17" className="stroke-card" strokeWidth={7} />
          <circle cx="42" cy="21" r="17" className="stroke-rose" />
          <path d="M22 4a17 17 0 0117 17" className="stroke-wine" />
        </svg>
        <h1 className="mb-7 text-center text-3xl font-semibold tracking-tight">
          {t('loginForm.heading')}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="username" className="field-label">
              {t('loginForm.username')}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="field"
              required
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="password" className="field-label">
              {t('loginForm.password')}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary min-h-[52px] w-full"
          >
            {loading ? t('loginForm.signingIn') : t('loginForm.signIn')}
          </button>
        </form>
      </div>
    </div>
  );
};
