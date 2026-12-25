import { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { categoryApi } from '../services/api';
import { useTranslation } from '../i18n/useTranslation';
import type { CategoryDTO } from '@wedding-planner/shared';

interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  category?: CategoryDTO;
}

export const CategoryFormModal = ({
  isOpen,
  onClose,
  onSuccess,
  category,
}: CategoryFormModalProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (category) {
      setName(category.name);
    } else {
      setName('');
    }
    setError('');
  }, [category, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (category) {
        await categoryApi.update(category.id, { name });
      } else {
        await categoryApi.create({ name });
      }
      onSuccess();
      onClose();
      setName('');
    } catch (err: any) {
      setError(err.response?.data?.message || t('categoryFormModal.saveFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={category ? t('categoryFormModal.editTitle') : t('categoryFormModal.createTitle')}
    >
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="form-error mb-4">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="name" className="field-label">
            {t('categoryFormModal.categoryName')}
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field"
            required
            autoFocus
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            disabled={loading}
          >
            {t('categoryFormModal.cancel')}
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading ? t('categoryFormModal.saving') : category ? t('categoryFormModal.update') : t('categoryFormModal.create')}
          </button>
        </div>
      </form>
    </Modal>
  );
};
