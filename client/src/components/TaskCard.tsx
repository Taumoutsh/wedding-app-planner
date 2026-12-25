import { useState, useEffect } from 'react';
import type { TaskDTO, SubtaskDTO } from '@wedding-planner/shared';
import { taskApi, subtaskApi } from '../services/api';
import { SubtaskItem } from './SubtaskItem';
import { TaskFormModal } from './TaskFormModal';
import { SubtaskFormModal } from './SubtaskFormModal';
import { ConfirmDialog } from './ConfirmDialog';
import { SortableList, DragHandle, type DragHandleProps } from './SortableList';
import { useTranslation } from '../i18n/useTranslation';
import { useNavigation } from '../contexts/NavigationContext';
import { useBudget, SPENDING_MASK } from '../contexts/BudgetContext';
import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';
import { formatPrice } from '../utils/format';

interface TaskCardProps {
  task: TaskDTO;
  onUpdate: () => void;
  dragHandle?: DragHandleProps;
  // When false, drag-and-drop of subtasks is disabled (used in "remaining only"
  // mode where the subtask list is filtered).
  sortable?: boolean;
}

export const TaskCard = ({ task, onUpdate, dragHandle, sortable = true }: TaskCardProps) => {
  const { t, language } = useTranslation();
  const { target } = useNavigation();
  const { showSpending } = useBudget();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSubtaskModal, setShowSubtaskModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true); // Default to expanded
  const [subtasks, setSubtasks] = useState<SubtaskDTO[]>(task.subtasks ?? []);

  // Expand automatically when a search result points to a subtask in this task.
  useEffect(() => {
    if (target && target.taskId === task.id) {
      setIsExpanded(true);
      document.cookie = `task-${task.id}-expanded=true; path=/; max-age=31536000`;
    }
  }, [target, task.id]);

  // Keep local subtask order in sync when the task data is refreshed.
  useEffect(() => {
    setSubtasks(task.subtasks ?? []);
  }, [task.subtasks]);

  const handleReorderSubtasks = async (orderedIds: number[]) => {
    const byId = new Map(subtasks.map((subtask) => [subtask.id, subtask]));
    const reordered = orderedIds
      .map((id) => byId.get(id))
      .filter((subtask): subtask is SubtaskDTO => subtask !== undefined);
    setSubtasks(reordered);
    try {
      await subtaskApi.reorder(orderedIds);
    } catch (error) {
      console.error('Failed to reorder subtasks:', error);
      onUpdate();
    }
  };

  // Load expand/collapse state from cookies
  useEffect(() => {
    const cookieName = `task-${task.id}-expanded`;
    const cookieValue = document.cookie
      .split('; ')
      .find((row) => row.startsWith(cookieName + '='))
      ?.split('=')[1];

    if (cookieValue !== undefined) {
      setIsExpanded(cookieValue === 'true');
    }
  }, [task.id]);

  // Save expand/collapse state to cookies
  const toggleExpanded = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    const cookieName = `task-${task.id}-expanded`;
    document.cookie = `${cookieName}=${newState}; path=/; max-age=31536000`; // 1 year
  };

  const handleDelete = async () => {
    try {
      await taskApi.delete(task.id);
      onUpdate();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <>
      <article className="rounded-[20px] bg-petal p-4 sm:p-5">
        <div className="flex items-start gap-1">
          <DragHandle handle={dragHandle} className="-ml-1.5 h-7 w-6 text-mauve/60 hover:text-ink" />
          <button
            onClick={toggleExpanded}
            aria-expanded={isExpanded}
            className="flex min-w-0 flex-1 items-start gap-2 text-left"
            title={isExpanded ? t('taskCard.collapse') : t('taskCard.expand')}
          >
            <Icon
              name="chevron"
              className={`mt-1 h-5 w-5 text-mauve transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
            />
            <span className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-semibold leading-snug sm:text-xl">{task.title}</h3>
              {task.comment && <span className="block text-[15px] text-mauve">{task.comment}</span>}
            </span>
            <span className="ml-1 flex-shrink-0 whitespace-nowrap pt-0.5 text-right">
              <span className="block font-semibold">{task.averageProgress.toFixed(0)} %</span>
              <span className="block text-[15px] text-mauve">
                {showSpending ? formatPrice(task.totalPrice || 0, language) : SPENDING_MASK}
              </span>
            </span>
          </button>
        </div>

        {isExpanded ? (
          <div className="mt-3.5">
            {subtasks.length > 0 ? (
              sortable ? (
                <SortableList
                  items={subtasks}
                  getId={(subtask) => subtask.id}
                  onReorder={handleReorderSubtasks}
                  strategy="vertical"
                  className="space-y-2"
                  renderItem={(subtask, subtaskDragHandle) => (
                    <SubtaskItem subtask={subtask} onUpdate={onUpdate} dragHandle={subtaskDragHandle} />
                  )}
                />
              ) : (
                <div className="space-y-2">
                  {subtasks.map((subtask) => (
                    <SubtaskItem key={subtask.id} subtask={subtask} onUpdate={onUpdate} />
                  ))}
                </div>
              )
            ) : (
              <p className="py-2 text-sm text-mauve">{t('taskCard.noSubtasks')}</p>
            )}

            <div className="-mb-2 mt-2 flex items-center justify-between gap-2">
              <button
                onClick={() => setShowSubtaskModal(true)}
                className="min-h-[44px] text-left font-semibold text-wine hover:text-wine-strong"
              >
                {t('taskCard.addSubtask')}
              </button>
              <div className="-mr-2 flex">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="btn-icon"
                  title={t('taskCard.editTask')}
                  aria-label={t('taskCard.editTask')}
                >
                  <Icon name="edit" className="h-[18px] w-[18px]" />
                </button>
                <button
                  onClick={() => setShowDeleteDialog(true)}
                  className="btn-icon hover:text-wine"
                  title={t('taskCard.deleteTask')}
                  aria-label={t('taskCard.deleteTask')}
                >
                  <Icon name="trash" className="h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <ProgressBar percentage={task.averageProgress} className="mt-3" />
        )}
      </article>

      <TaskFormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSuccess={onUpdate}
        task={task}
        categoryId={task.categoryId}
      />

      <SubtaskFormModal
        isOpen={showSubtaskModal}
        onClose={() => setShowSubtaskModal(false)}
        onSuccess={onUpdate}
        taskId={task.id}
      />

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title={t('taskCard.deleteTitle')}
        message={t('taskCard.deleteMessage', { title: task.title })}
      />
    </>
  );
};
