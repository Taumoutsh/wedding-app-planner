import { Modal } from './Modal';
import { useTranslation } from '../i18n/useTranslation';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
}: ConfirmDialogProps) => {
  const { t } = useTranslation();
  const defaultConfirmText = confirmText || t('confirmDialog.delete');
  const defaultCancelText = cancelText || t('confirmDialog.cancel');
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="mb-6 text-mauve">{message}</p>

      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="btn-secondary"
        >
          {defaultCancelText}
        </button>
        <button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="btn-primary"
        >
          {defaultConfirmText}
        </button>
      </div>
    </Modal>
  );
};
