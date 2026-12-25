import { useTranslation } from '../i18n/useTranslation';
import { useTheme } from '../theme/ThemeContext';
import { Icon } from './Icon';

export const ThemeToggle = ({ className = '' }: { className?: string }) => {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme');

  return (
    <button type="button" onClick={toggleTheme} className={`btn-header px-3 ${className}`} title={label} aria-label={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
};
