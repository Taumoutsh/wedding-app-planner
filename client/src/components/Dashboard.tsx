import { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { categoryApi } from '../services/api';
import { useTranslation } from '../i18n/useTranslation';
import type { CategoryDTO } from '@wedding-planner/shared';
import { CategoryCard } from './CategoryCard';
import { CategoryFormModal } from './CategoryFormModal';
import { SortableList } from './SortableList';
import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';
import { WeddingRings } from './WeddingRings';
import { SubtaskSearch } from './SubtaskSearch';
import { ThemeToggle } from './ThemeToggle';
import { TodoListView } from './TodoListView';
import { NavigationProvider } from '../contexts/NavigationContext';
import { BudgetContext, SPENDING_MASK } from '../contexts/BudgetContext';
import { exportToExcel } from '../utils/exportToExcel';
import { formatPrice, isLate } from '../utils/format';

interface DashboardProps {
  onOpenAdmin?: () => void;
}

export const Dashboard = ({ onOpenAdmin }: DashboardProps) => {
  const { user, logout } = useAuth();
  const { t, language } = useTranslation();
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  // True once the search toolbar is pinned to the top of the window.
  const [isPinned, setIsPinned] = useState(false);
  const lastRequest = useRef(0);
  const toolbarSentinel = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [remainingOnly, setRemainingOnly] = useState<boolean>(
    () => localStorage.getItem('remainingOnly') === 'true'
  );
  const [showTodoList, setShowTodoList] = useState(false);
  const [showSpending, setShowSpending] = useState<boolean>(
    () => localStorage.getItem('showSpending') !== 'false'
  );

  useEffect(() => {
    localStorage.setItem('remainingOnly', String(remainingOnly));
  }, [remainingOnly]);

  useEffect(() => {
    localStorage.setItem('showSpending', String(showSpending));
  }, [showSpending]);

  // In "remaining only" mode, hide anything already at 100%: completed subtasks,
  // completed tasks, and fully-complete categories.
  const visibleCategories = useMemo(() => {
    if (!remainingOnly) return categories;
    return categories
      .map((cat) => ({
        ...cat,
        tasks: (cat.tasks ?? [])
          .filter((task) => task.averageProgress < 100)
          .map((task) => ({
            ...task,
            subtasks: (task.subtasks ?? []).filter((st) => st.progressPercentage < 100),
          })),
      }))
      .filter((cat) => cat.averageProgress < 100);
  }, [categories, remainingOnly]);

  const hasToolbar = categories.length > 0 && !showTodoList;

  useEffect(() => {
    const sentinel = toolbarSentinel.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsPinned(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasToolbar]);

  const loadCategories = async () => {
    const request = ++lastRequest.current;
    try {
      const response = await categoryApi.getAll();
      // A newer reload is already on its way: this answer may be stale.
      if (request !== lastRequest.current) return;
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const overallProgress = () => {
    const allSubtasks = categories.flatMap((cat) =>
      cat.tasks?.flatMap((task) => task.subtasks || []) || []
    );

    if (allSubtasks.length === 0) return 0;

    const totalWeight = allSubtasks.reduce((sum, subtask) => sum + subtask.weight, 0);
    if (totalWeight === 0) return 0;

    const weightedSum = allSubtasks.reduce(
      (sum, subtask) => sum + (subtask.progressPercentage * subtask.weight),
      0
    );

    return Math.round((weightedSum / totalWeight) * 100) / 100;
  };

  const totalBudget = () => {
    return Math.round(categories.reduce((sum, cat) => sum + (cat.totalPrice || 0), 0) * 100) / 100;
  };

  const allSubtasks = categories.flatMap((cat) => cat.tasks?.flatMap((task) => task.subtasks ?? []) ?? []);
  const doneCount = allSubtasks.filter((subtask) => subtask.progressPercentage >= 100).length;
  const lateCount = allSubtasks.filter((subtask) => isLate(subtask.date, subtask.progressPercentage)).length;
  const progress = Math.round(overallProgress());
  const budget = showSpending ? formatPrice(totalBudget(), language) : SPENDING_MASK;

  const handleReorderCategories = async (orderedIds: number[]) => {
    const byId = new Map(categories.map((category) => [category.id, category]));
    const reordered = orderedIds
      .map((id) => byId.get(id))
      .filter((category): category is CategoryDTO => category !== undefined);
    setCategories(reordered);
    try {
      await categoryApi.reorder(orderedIds);
    } catch (error) {
      console.error('Failed to reorder categories:', error);
      loadCategories();
    }
  };

  const handleExport = async () => {
    if (exporting || categories.length === 0) return;
    setExporting(true);
    try {
      await exportToExcel(categories, t, language);
    } catch (error) {
      console.error('Failed to export:', error);
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-blush">
        <div className="text-xl text-mauve">{t('dashboard.loading')}</div>
      </div>
    );
  }

  const spendingLabel = showSpending ? t('dashboard.hideSpending') : t('dashboard.showSpending');

  return (
    <NavigationProvider>
    <BudgetContext.Provider value={{ showSpending }}>
    <div className="min-h-screen bg-page">
      <header className="bg-blush">
        <div className="mx-auto max-w-6xl px-4 pb-3 pt-4 sm:px-6 lg:px-8 lg:pb-8">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 truncate text-sm text-mauve sm:text-base">
              <span className="font-semibold text-ink">{user?.username}</span>
              {user?.weddingName ? ` · ${user.weddingName}` : ''}
            </p>
            <div className="flex flex-shrink-0 items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
              {categories.length > 0 && (
                <>
                  <button
                    onClick={() => setShowTodoList((v) => !v)}
                    aria-pressed={showTodoList}
                    className={`btn px-3 font-medium lg:px-4 ${showTodoList ? 'bg-ink text-page' : 'bg-card text-ink hover:bg-petal'}`}
                    title={t('dashboard.todoListButton')}
                    aria-label={t('dashboard.todoListButton')}
                  >
                    <Icon name="list" />
                    <span className="hidden lg:inline">{t('dashboard.todoListButton')}</span>
                  </button>
                  <button
                    onClick={() => setShowSpending((v) => !v)}
                    aria-pressed={!showSpending}
                    className="btn-header px-3 lg:px-4"
                    title={spendingLabel}
                    aria-label={spendingLabel}
                  >
                    <Icon name={showSpending ? 'eye' : 'eyeOff'} />
                    <span className="hidden lg:inline">{spendingLabel}</span>
                  </button>
                  <button
                    onClick={handleExport}
                    disabled={exporting}
                    className="btn-header px-3 lg:px-4"
                    title={t('export.button')}
                    aria-label={t('export.button')}
                  >
                    <Icon name="download" />
                    <span className="hidden lg:inline">
                      {exporting ? t('export.exporting') : t('export.button')}
                    </span>
                  </button>
                </>
              )}
              <ThemeToggle />
              {user?.isAdmin && onOpenAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="btn-header px-3"
                  title={t('admin.title')}
                  aria-label={t('admin.title')}
                >
                  <Icon name="gear" />
                </button>
              )}
              <button
                onClick={logout}
                className="btn-header px-3"
                title={t('dashboard.logout')}
                aria-label={t('dashboard.logout')}
              >
                <Icon name="logout" />
              </button>
            </div>
          </div>

          <div className="mt-1 sm:mt-5 lg:mt-4 lg:flex lg:gap-14">
            {/* On desktop the bottom padding leaves room for the toolbar, which is pulled
                up beside the rings (it lives outside the header so it can stay sticky). */}
            <div className={`lg:flex lg:flex-1 lg:flex-col ${hasToolbar ? 'lg:justify-end lg:pb-[100px]' : 'lg:justify-center'}`}>
              <h1 className="text-4xl font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl">
                {t('dashboard.heading')}
              </h1>
              {allSubtasks.length > 0 && (
                <p className="mt-2 text-base text-mauve lg:mt-4 lg:text-lg">
                  {t('dashboard.doneSummary', { done: String(doneCount), total: String(allSubtasks.length) })}
                  {lateCount > 0 && (
                    <span className="font-semibold text-wine">
                      {' '}
                      {t(lateCount === 1 ? 'dashboard.lateOne' : 'dashboard.lateMany', { count: String(lateCount) })}
                    </span>
                  )}
                </p>
              )}
            </div>
            <WeddingRings
              percentage={progress}
              progressLabel={t('dashboard.progressCaption')}
              budget={budget}
              budgetLabel={t('dashboard.budgetCaption')}
              className="mx-auto mt-4 w-full max-w-[320px] lg:mt-0 lg:max-w-[500px] lg:flex-1"
            />
          </div>
        </div>
      </header>

      {hasToolbar && (
        <>
          <div ref={toolbarSentinel} className="h-px bg-blush lg:-mt-[133px]" />
          <div
            className={`sticky top-0 z-20 lg:mb-14 ${isPinned ? 'bg-blush shadow-[0_1px_0_rgb(var(--hush))]' : 'bg-blush lg:bg-transparent'}`}
          >
            <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
              {isPinned && (
                <div className="hidden flex-shrink-0 items-center gap-3 font-semibold sm:flex">
                  <ProgressBar percentage={progress} className="w-24 !bg-track" />
                  <span>{progress} %</span>
                  <span className="font-normal text-mauve">{budget}</span>
                </div>
              )}
              <div className={`flex min-w-0 flex-1 items-center gap-3 ${isPinned ? '' : 'lg:max-w-[calc(50%-28px)]'}`}>
                <SubtaskSearch categories={categories} />
                <button
                  onClick={() => setRemainingOnly((v) => !v)}
                  aria-pressed={remainingOnly}
                  className={`btn min-h-[52px] ${remainingOnly ? 'bg-ink text-page' : 'bg-card text-ink hover:bg-petal'}`}
                >
                  <Icon name="filter" />
                  {t('dashboard.remainingOnly')}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-3 sm:px-6 lg:px-8">
        {categories.length === 0 ? (
          <div className="text-center py-12">
            <p className="mb-4 text-mauve">{t('dashboard.noCategoriesEmpty')}</p>
            <button
              onClick={() => setShowCategoryModal(true)}
              className="btn-primary min-h-[52px]"
            >
              {t('dashboard.createCategory')}
            </button>
          </div>
        ) : showTodoList ? (
          <TodoListView
            categories={categories}
            onUpdate={loadCategories}
            onBack={() => setShowTodoList(false)}
          />
        ) : remainingOnly ? (
          <div className="divide-y divide-hush">
            {visibleCategories.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🎉</div>
                <p className="text-mauve">{t('dashboard.allDone')}</p>
              </div>
            ) : (
              visibleCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onUpdate={loadCategories}
                  sortable={false}
                />
              ))
            )}
          </div>
        ) : (
          <div>
            <SortableList
              items={categories}
              getId={(category) => category.id}
              onReorder={handleReorderCategories}
              strategy="vertical"
              className="divide-y divide-hush border-b border-hush"
              renderItem={(category, dragHandle) => (
                <CategoryCard
                  category={category}
                  onUpdate={loadCategories}
                  dragHandle={dragHandle}
                />
              )}
            />

            {/* Add category button below the last category */}
            <div className="pt-7">
              <button
                onClick={() => setShowCategoryModal(true)}
                className="btn-primary min-h-[52px] px-6"
              >
                {t('dashboard.addCategory')}
              </button>
            </div>
          </div>
        )}
      </main>

      <CategoryFormModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        onSuccess={loadCategories}
      />
    </div>
    </BudgetContext.Provider>
    </NavigationProvider>
  );
};
