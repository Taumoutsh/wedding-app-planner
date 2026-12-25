import { useEffect, useRef, useState } from 'react';
import type { SubtaskDTO } from '@wedding-planner/shared';
import { subtaskApi } from '../services/api';
import { useTranslation } from '../i18n/useTranslation';
import { useNavigation } from '../contexts/NavigationContext';
import { useBudget, SPENDING_MASK } from '../contexts/BudgetContext';
import { SubtaskFormModal } from './SubtaskFormModal';
import { ConfirmDialog } from './ConfirmDialog';
import { DragHandle, type DragHandleProps } from './SortableList';
import { Icon } from './Icon';
import { ProgressRing } from './ProgressRing';
import { formatDate, formatPrice, isLate } from '../utils/format';

interface SubtaskItemProps {
  subtask: SubtaskDTO;
  onUpdate: () => void;
  dragHandle?: DragHandleProps;
}

export const SubtaskItem = ({ subtask, onUpdate, dragHandle }: SubtaskItemProps) => {
  const { t, language } = useTranslation();
  const { target, clearTarget } = useNavigation();
  const { showSpending } = useBudget();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const [inTodoList, setInTodoList] = useState(subtask.inTodoList);
  const wantedTodo = useRef(subtask.inTodoList);
  const savedTodo = useRef(subtask.inTodoList);
  const savingTodo = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // When a search result targets this subtask, scroll it into view and flash a
  // highlight. The parent task/category have already expanded by this point.
  // We then clear the target so later folding/unfolding doesn't re-navigate.
  useEffect(() => {
    if (!target || target.subtaskId !== subtask.id) return;
    setHighlight(true);
    const el = rootRef.current;
    setTimeout(() => {
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    clearTarget();
  }, [target, subtask.id, clearTarget]);

  // Fade the highlight out on its own timer, independent of the navigation state.
  useEffect(() => {
    if (!highlight) return;
    const timer = setTimeout(() => setHighlight(false), 2500);
    return () => clearTimeout(timer);
  }, [highlight]);

  // Follow the server state, except while a toggle is still being saved.
  useEffect(() => {
    if (savingTodo.current) return;
    savedTodo.current = subtask.inTodoList;
    wantedTodo.current = subtask.inTodoList;
    setInTodoList(subtask.inTodoList);
  }, [subtask]);

  // Every click flips the button at once. Requests go one at a time and stop once
  // the server has the last requested state, so quick clicks are never lost.
  const handleToggleTodo = async () => {
    wantedTodo.current = !wantedTodo.current;
    setInTodoList(wantedTodo.current);
    if (savingTodo.current) return;

    savingTodo.current = true;
    try {
      while (savedTodo.current !== wantedTodo.current) {
        const next = wantedTodo.current;
        await subtaskApi.setTodo(subtask.id, next);
        savedTodo.current = next;
      }
    } catch (error) {
      console.error('Failed to update todo state:', error);
      wantedTodo.current = savedTodo.current;
      setInTodoList(savedTodo.current);
    } finally {
      savingTodo.current = false;
    }
    onUpdate();
  };

  const handleDelete = async () => {
    try {
      await subtaskApi.delete(subtask.id);
      onUpdate();
    } catch (error) {
      console.error('Failed to delete subtask:', error);
    }
  };

  const late = isLate(subtask.date, subtask.progressPercentage);
  const todoLabel = inTodoList ? t('subtaskItem.removeFromTodo') : t('subtaskItem.addToTodo');

  return (
    <>
      <div
        ref={rootRef}
        className={`group relative scroll-mt-32 rounded-xl bg-card p-3 transition ${highlight ? 'ring-2 ring-wine ring-offset-2' : ''}`}
      >
        <div className="flex items-start gap-2.5">
          <div className="flex flex-shrink-0 flex-col items-center gap-0.5">
            <ProgressRing percentage={subtask.progressPercentage} />
            {/* The todo button is hidden until hover with a mouse, so flag the state here
                (under the ring, where it never shifts the text). */}
            {inTodoList && (
              <span className="hidden text-wine mouse:block" title={t('dashboard.todoListButton')}>
                <Icon name="list" className="h-4 w-4" />
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="break-words font-semibold leading-snug">{subtask.title}</h4>
            <p className="text-sm text-mauve">
              {subtask.date && (
                <span className={late ? 'font-semibold text-wine' : ''}>
                  {late && `${t('subtaskItem.late')}, `}
                  {formatDate(subtask.date, language)}
                  {' · '}
                </span>
              )}
              {subtask.createdBy}
              <span title={t('subtaskFormModal.weight')}>
                {' · '}
                {t('subtaskItem.weight', { weight: String(subtask.weight) })}
              </span>
            </p>
          </div>
          <div className="flex-shrink-0 whitespace-nowrap text-right text-sm">
            <span className="block font-bold">{subtask.progressPercentage} %</span>
            {!!subtask.price && (
              <span className="block text-mauve">
                {showSpending ? formatPrice(subtask.price, language) : SPENDING_MASK}
              </span>
            )}
          </div>
        </div>

        {subtask.comment && (
          <p className="mt-1.5 whitespace-pre-wrap break-words pl-[34px] text-sm text-mauve">{subtask.comment}</p>
        )}

        <div className="-mb-1.5 mt-0.5 flex items-center pl-[34px] mouse:mb-0">
          {subtask.link && (
            <a
              href={subtask.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-wine underline underline-offset-2 hover:text-wine-strong"
            >
              <Icon name="link" className="h-4 w-4" />
              {t('subtaskItem.linkLabel')}
            </a>
          )}
          {/* With a mouse the actions show on hover or keyboard focus, over the percentage. */}
          <div className="-mr-2 ml-auto flex mouse:absolute mouse:right-2 mouse:top-1 mouse:mr-0 mouse:rounded-lg mouse:bg-card mouse:opacity-0 mouse:transition-opacity mouse:has-[:focus-visible]:opacity-100 mouse:group-hover:opacity-100">
            <button
              onClick={handleToggleTodo}
              className={`btn-icon mouse:h-7 mouse:w-7 ${inTodoList ? '!bg-wine !text-on-wine hover:!bg-wine-strong' : ''}`}
              title={todoLabel}
              aria-label={todoLabel}
              aria-pressed={inTodoList}
            >
              <Icon name="list" className="h-[18px] w-[18px]" />
            </button>
            <button
              onClick={() => setShowEditModal(true)}
              className="btn-icon mouse:h-7 mouse:w-7"
              title={t('subtaskItem.editSubtask')}
              aria-label={t('subtaskItem.editSubtask')}
            >
              <Icon name="edit" className="h-[18px] w-[18px]" />
            </button>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="btn-icon hover:text-wine mouse:h-7 mouse:w-7"
              title={t('subtaskItem.deleteSubtask')}
              aria-label={t('subtaskItem.deleteSubtask')}
            >
              <Icon name="trash" className="h-[18px] w-[18px]" />
            </button>
            <DragHandle handle={dragHandle} className="h-9 w-9 mouse:h-7 mouse:w-7 text-mauve/60 hover:text-ink" />
          </div>
        </div>
      </div>

      <SubtaskFormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSuccess={onUpdate}
        taskId={subtask.taskId}
        subtask={subtask}
      />

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title={t('subtaskItem.deleteTitle')}
        message={t('subtaskItem.deleteMessage', { title: subtask.title })}
      />
    </>
  );
};
