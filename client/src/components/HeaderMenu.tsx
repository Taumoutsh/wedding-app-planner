import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../i18n/useTranslation';
import { Icon, type IconName } from './Icon';

export interface HeaderMenuItem {
  icon: IconName;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  // Settings that can be flipped back and forth leave the menu open.
  keepOpen?: boolean;
}

export const HeaderMenu = ({ items }: { items: HeaderMenuItem[] }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Fold the menu on Escape or when clicking elsewhere.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative z-30 flex-shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="header-menu"
        className="btn-header px-3"
        title={t('dashboard.menu')}
        aria-label={t('dashboard.menu')}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>

      {open && (
        <div
          id="header-menu"
          className="absolute right-0 top-full mt-2 w-max min-w-[240px] rounded-2xl bg-card p-2 shadow-xl ring-1 ring-hush"
        >
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                item.onClick();
                if (!item.keepOpen) setOpen(false);
              }}
              disabled={item.disabled}
              aria-pressed={item.active}
              className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${item.active ? 'bg-ink text-page' : 'text-ink hover:bg-blush'}`}
            >
              <Icon name={item.icon} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
