import { useState } from 'react';
import { useSettings } from '@/contexts/SettingsContext';
import { useAuth } from '@/contexts/AuthContext';
import { LogoIcon } from './icons/LogoIcon';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';

interface AuthPageProps {
  onSkip: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onSkip }) => {
  const { t } = useSettings();
  const { signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim() || !password.trim()) {
      setError(t('auth_error'));
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError(t('auth_password_mismatch'));
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        const result = await signIn(email, password);
        if (result.error) {
          setError(result.error);
        }
      } else {
        const result = await signUp(email, password);
        if (result.error) {
          setError(result.error);
        } else {
          setSuccess(t('auth_check_email'));
        }
      }
    } catch (err: any) {
      setError(err.message || t('auth_error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col">
      <header className="w-full flex items-center justify-between px-6 py-3.5 bg-white/85 dark:bg-gray-800/85 border-b-2 border-gray-200 dark:border-gray-700/50 backdrop-blur-xl shadow-md">
        <div className="flex items-center gap-3">
          <LogoIcon className="w-8 h-8" />
          <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">AutoTubeX</h1>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white/90 dark:bg-gray-800/90 rounded-2xl border-2 border-gray-200/50 dark:border-gray-700/30 shadow-2xl backdrop-blur-sm p-8">
            <div className="text-center mb-8">
              <LogoIcon className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white" data-testid="text-auth-title">
                {t('auth_welcome')}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                {isLogin ? t('auth_login_desc') : t('auth_register_desc')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  {t('auth_email')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors"
                  placeholder="email@example.com"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  {t('auth_password')}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  data-testid="input-password"
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('auth_confirm_password')}
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors"
                    placeholder="••••••••"
                    required
                    minLength={6}
                    data-testid="input-confirm-password"
                  />
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm" data-testid="text-auth-error">
                  {error}
                </div>
              )}

              {success && (
                <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 text-sm" data-testid="text-auth-success">
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-lg transition-colors shadow-lg shadow-blue-500/25"
                data-testid="button-auth-submit"
              >
                {loading ? '...' : isLogin ? t('auth_login_button') : t('auth_register_button')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-sm"
                data-testid="button-toggle-auth-mode"
              >
                {isLogin ? t('auth_no_account') : t('auth_has_account')}
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
              <span className="text-gray-400 dark:text-gray-500 text-sm">{t('auth_or')}</span>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
            </div>

            <button
              onClick={onSkip}
              className="mt-4 w-full py-3 px-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold transition-colors"
              data-testid="button-skip-auth"
            >
              {t('auth_skip')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
