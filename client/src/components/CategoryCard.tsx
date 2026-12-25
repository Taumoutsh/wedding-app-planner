import { useState, useEffect } from 'react';
import type { CategoryDTO, TaskDTO } from '@wedding-planner/shared';
import { categoryApi, taskApi } from '../services/api';
import { TaskCard } from './TaskCard';
import { CategoryFormModal } from './CategoryFormModal';
import { TaskFormModal } from './TaskFormModal';
import { ConfirmDialog } from './ConfirmDialog';
import { SortableList, DragHandle, type DragHandleProps } from './SortableList';
import { useTranslation } from '../i18n/useTranslation';
import { useNavigation } from '../contexts/NavigationContext';
import { useBudget, SPENDING_MASK } from '../contexts/BudgetContext';
import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';
import { formatPrice } from '../utils/format';

interface CategoryCardProps {
  category: CategoryDTO;
  onUpdate: () => void;
  dragHandle?: DragHandleProps;
  // When false, drag-and-drop is disabled (e.g. in "remaining only" mode where
  // the task list is filtered and reordering would corrupt positions).
  sortable?: boolean;
}

export const CategoryCard = ({ category, onUpdate, dragHandle, sortable = true }: CategoryCardProps) => {
  const { t, language } = useTranslation();
  const { target } = useNavigation();
  const { showSpending } = useBudget();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false); // Default to collapsed
  const [tasks, setTasks] = useState<TaskDTO[]>(category.tasks ?? []);

  // Expand automatically when a search result points to a subtask in this category.
  useEffect(() => {
    if (target && target.categoryId === category.id) {
      setIsExpanded(true);
      document.cookie = `category-${category.id}-expanded=true; path=/; max-age=31536000`;
    }
  }, [target, category.id]);

  // Keep local task order in sync when the category data is refreshed.
  useEffect(() => {
    setTasks(category.tasks ?? []);
  }, [category.tasks]);

  const handleReorderTasks = async (orderedIds: number[]) => {
    const byId = new Map(tasks.map((task) => [task.id, task]));
    const reordered = orderedIds
      .map((id) => byId.get(id))
      .filter((task): task is TaskDTO => task !== undefined);
    setTasks(reordered);
    try {
      await taskApi.reorder(orderedIds);
    } catch (error) {
      console.error('Failed to reorder tasks:', error);
      onUpdate();
    }
  };

  // Load expand/collapse state from cookies
  useEffect(() => {
    const cookieName = `category-${category.id}-expanded`;
    const cookieValue = document.cookie
      .split('; ')
      .find((row) => row.startsWith(cookieName + '='))
      ?.split('=')[1];

    if (cookieValue !== undefined) {
      setIsExpanded(cookieValue === 'true');
    } else {
      // Initialize cookie with default collapsed state (false)
      document.cookie = `${cookieName}=false; path=/; max-age=31536000`; // 1 year
    }
  }, [category.id]);

  // Save expand/collapse state to cookies
  const toggleExpanded = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    const cookieName = `category-${category.id}-expanded`;
    document.cookie = `${cookieName}=${newState}; path=/; max-age=31536000`; // 1 year
  };

  const handleDelete = async () => {
    try {
      await categoryApi.delete(category.id);
      onUpdate();
    } catch (error) {
      console.error('Failed to delete category:', error);
    }
  };

  const openCount = (category.tasks ?? [])
    .flatMap((task) => task.subtasks ?? [])
    .filter((subtask) => subtask.progressPercentage < 100).length;

  const actions = (
    <>
      <button
        onClick={() => setShowEditModal(true)}
        className="btn-icon"
        title={t('categoryCard.editCategory')}
        aria-label={t('categoryCard.editCategory')}
      >
        <Icon name="edit" />
      </button>
      <button
        onClick={() => setShowDeleteDialog(true)}
        className="btn-icon hover:text-wine"
        title={t('categoryCard.deleteCategory')}
        aria-label={t('categoryCard.deleteCategory')}
      >
        <Icon name="trash" />
      </button>
    </>
  );

  return (
    <>
      <section className="bg-white">
        <div className="flex items-start gap-1 sm:items-center">
          <DragHandle handle={dragHandle} className="mt-3.5 h-9 w-6 text-mauve/60 hover:text-ink sm:mt-0" />
          <button
            onClick={toggleExpanded}
            aria-expanded={isExpanded}
            className="flex min-h-[76px] min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2 py-3.5 text-left"
            title={isExpanded ? t('categoryCard.collapse') : t('categoryCard.expand')}
          >
            <span className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:flex-1 sm:gap-3">
              <Icon
                name="chevron"
                className={`h-5 w-5 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
              />
              <h2 className="min-w-0 flex-1 break-words text-xl font-semibold leading-tight sm:text-2xl">{category.name}</h2>
              <span className="whitespace-nowrap font-semibold sm:hidden">
                {showSpending ? formatPrice(category.totalPrice || 0, language) : SPENDING_MASK}
              </span>
            </span>
            <span className="hidden w-24 text-mauve lg:block">
              {openCount > 0 ? t('categoryCard.openCount', { count: String(openCount) }) : t('categoryCard.allDone')}
            </span>
            <span className="flex w-full items-center gap-3 pl-7 sm:w-52 sm:pl-0">
              <ProgressBar percentage={category.averageProgress} className="flex-1" />
              <span className="w-12 text-right font-semibold">{category.averageProgress.toFixed(0)} %</span>
            </span>
            <span className="hidden w-28 whitespace-nowrap text-right font-semibold sm:block">
              {showSpending ? formatPrice(category.totalPrice || 0, language) : SPENDING_MASK}
            </span>
          </button>
          <div className="hidden flex-shrink-0 sm:flex">{actions}</div>
        </div>

        {isExpanded && (
          <div className="pb-7 pt-1">
            {!category.tasks || category.tasks.length === 0 ? (
              <p className="py-4 text-mauve">{t('categoryCard.noTasks')}</p>
            ) : sortable ? (
              <SortableList
                items={tasks}
                getId={(task) => task.id}
                onReorder={handleReorderTasks}
                strategy="grid"
                className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3"
                renderItem={(task, taskDragHandle) => (
                  <TaskCard task={task} onUpdate={onUpdate} dragHandle={taskDragHandle} />
                )}
              />
            ) : (
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} onUpdate={onUpdate} sortable={false} />
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center justify-between gap-2">
              <button onClick={() => setShowTaskModal(true)} className="btn-secondary">
                {t('categoryCard.addTask')}
              </button>
              {/* On phones the header row has no room for these. */}
              <div className="flex sm:hidden">{actions}</div>
            </div>
          </div>
        )}
      </section>

      <CategoryFormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSuccess={onUpdate}
        category={category}
      />

      <TaskFormModal
        isOpen={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        onSuccess={onUpdate}
        categoryId={category.id}
      />

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title={t('categoryCard.deleteTitle')}
        message={t('categoryCard.deleteMessage', { name: category.name })}
      />
    </>
  );
};
