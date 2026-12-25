import { useMemo, useState } from 'react';
import type { CategoryDTO } from '@wedding-planner/shared';
import { subtaskApi } from '../services/api';
import { useTranslation } from '../i18n/useTranslation';
import { formatDate, isLate } from '../utils/format';
import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';

interface TodoItem {
  subtaskId: number;
  title: string;
  categoryName: string;
  taskTitle: string;
  date: Date | null;
  progressPercentage: number;
}

interface TodoListViewProps {
  categories: CategoryDTO[];
  onUpdate: () => void;
  onBack: () => void;
}

export const TodoListView = ({ categories, onUpdate, onBack }: TodoListViewProps) => {
  const { t, language } = useTranslation();
  // Ids currently being removed, so their row can fade out before the refetch.
  const [removing, setRemoving] = useState<Set<number>>(new Set());

  const items = useMemo<TodoItem[]>(() => {
    const list: TodoItem[] = [];
    for (const cat of categories) {
      for (const task of cat.tasks ?? []) {
        for (const sub of task.subtasks ?? []) {
          if (!sub.inTodoList) continue;
          list.push({
            subtaskId: sub.id,
            title: sub.title,
            categoryName: cat.name,
            taskTitle: task.title,
            date: sub.date ? new Date(sub.date) : null,
            progressPercentage: sub.progressPercentage,
          });
        }
      }
    }
    // Soonest deadlines first; undated items last.
    return list.sort((a, b) => {
      if (a.date && b.date) return a.date.getTime() - b.date.getTime();
      if (a.date) return -1;
      if (b.date) return 1;
      return 0;
    });
  }, [categories]);

  const handleRemove = async (subtaskId: number) => {
    setRemoving((prev) => new Set(prev).add(subtaskId));
    try {
      await subtaskApi.setTodo(subtaskId, false);
      onUpdate();
    } catch (error) {
      console.error('Failed to remove from todo list:', error);
      setRemoving((prev) => {
        const next = new Set(prev);
        next.delete(subtaskId);
        return next;
      });
    }
  };

  const backButton = (
    <button
      onClick={onBack}
      className="btn-secondary mb-6 mt-3"
    >
      <Icon name="back" className="h-4 w-4" />
      {t('dashboard.backToAll')}
    </button>
  );

  if (items.length === 0) {
    return (
      <div>
        {backButton}
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📝</div>
          <p className="text-mauve">{t('todo.empty')}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {backButton}
      <div>
      <div className="mb-3">
        <h2 className="text-3xl font-semibold tracking-tight">
          {t('todo.viewTitle')}{' '}
          <span className="font-normal text-mauve">({items.length})</span>
        </h2>
      </div>
      <ul className="divide-y divide-hush border-y border-hush">
        {items.map((item) => {
          const late = isLate(item.date, item.progressPercentage);
          const isRemoving = removing.has(item.subtaskId);
          return (
            <li
              key={item.subtaskId}
              className={`flex items-center gap-3 py-3 transition ${isRemoving ? 'opacity-40' : ''}`}
            >
              <button
                type="button"
                onClick={() => handleRemove(item.subtaskId)}
                disabled={isRemoving}
                className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-track text-transparent hover:border-wine hover:bg-blush hover:text-wine transition"
                title={t('todo.check')}
                aria-label={t('todo.check')}
              >
                <Icon name="check" className="h-4 w-4" />
              </button>

              <div className="min-w-0 flex-1">
                <p className="break-words font-semibold">{item.title}</p>
                <p className="truncate text-sm text-mauve">
                  {item.categoryName} › {item.taskTitle}
                </p>
              </div>

              <div className="flex flex-shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-5">
                {item.date && (
                  <span className={`whitespace-nowrap text-sm ${late ? 'font-semibold text-wine' : 'text-mauve'}`}>
                    {formatDate(item.date, language)}
                  </span>
                )}
                <div className="flex items-center gap-1.5">
                  <ProgressBar percentage={item.progressPercentage} className="hidden w-20 sm:block" />
                  <span className="w-11 text-right text-sm font-semibold">{item.progressPercentage} %</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      </div>
    </div>
  );
};
