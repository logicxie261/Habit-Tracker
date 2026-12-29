import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BLOCKS,
  DEFAULT_HABITS,
  HABITS_STORAGE_KEY,
  STORAGE_KEY,
  type Habit,
  type ProgressState,
} from './types/habit';
import { ProgressSummary } from './components/ProgressSummary';
import { HabitBlockTable } from './components/HabitBlockTable';
import {
  AddHabitModal,
  BackupModal,
  DeleteHabitModal,
  EditHabitModal,
  ResetProgressModal,
} from './components/HabitModals';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

function loadInitialHabits(): Habit[] {
  try {
    const saved = localStorage.getItem(HABITS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter(
          (item): item is Habit =>
            Boolean(item) && typeof item.id === 'string' && typeof item.name === 'string'
        );
      }
    }
  } catch (error) {
    console.error('Gagal memuat daftar kebiasaan:', error);
  }
  return DEFAULT_HABITS.map((h) => ({ ...h }));
}

function loadInitialProgress(): ProgressState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return parsed as ProgressState;
      }
    }
  } catch (error) {
    console.error('Gagal memuat progres dari localStorage:', error);
  }
  return {};
}

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(loadInitialHabits);
  const [progressState, setProgressState] = useState<ProgressState>(loadInitialProgress);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [habitPendingDelete, setHabitPendingDelete] = useState<Habit | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
    } catch (error) {
      console.error('Gagal menyimpan daftar kebiasaan:', error);
    }
  }, [habits]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
    } catch (error) {
      console.error('Gagal menyimpan progres:', error);
    }
  }, [progressState]);

  const { totalCheckboxes, overallChecked, overallPercent, habitTotals } = useMemo(() => {
    const total = habits.length * 90;
    let checkedCount = 0;
    const totals: Record<string, number> = {};

    habits.forEach((habit) => {
      let count = 0;
      for (let day = 1; day <= 90; day++) {
        if (progressState[`${habit.id}_${day}`]) {
          count++;
          checkedCount++;
        }
      }
      totals[habit.id] = count;
    });

    const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
    return {
      totalCheckboxes: total,
      overallChecked: checkedCount,
      overallPercent: percent,
      habitTotals: totals,
    };
  }, [habits, progressState]);

  const handleToggleCheck = useCallback((habitId: string, day: number) => {
    const key = `${habitId}_${day}`;
    setProgressState((prev) => {
      if (prev[key]) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: true };
    });
  }, []);

  const handleAddHabit = useCallback((name: string) => {
    const newHabit: Habit = {
      id: `h_${Date.now()}`,
      name,
    };
    setHabits((prev) => [...prev, newHabit]);
  }, []);

  const handleSaveHabits = useCallback((updatedHabits: Habit[]) => {
    setHabits(updatedHabits);
  }, []);

  const handleConfirmDeleteHabit = useCallback(() => {
    if (!habitPendingDelete) return;
    const targetId = habitPendingDelete.id;

    setHabits((prev) => prev.filter((h) => h.id !== targetId));
    setProgressState((prev) => {
      const next: ProgressState = {};
      Object.entries(prev).forEach(([key, value]) => {
        if (!key.startsWith(`${targetId}_`) && value) {
          next[key] = true;
        }
      });
      return next;
    });
    setHabitPendingDelete(null);
  }, [habitPendingDelete]);

  const handleResetAll = useCallback(() => {
    setProgressState({});
  }, []);

  const handleRestoreBackup = useCallback((restoredHabits: Habit[], restoredProgress: ProgressState) => {
    setHabits(restoredHabits);
    setProgressState(restoredProgress);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-8 sm:pt-12">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 inline-block relative">
          90 Hari Challenge
          <span className="block h-1.5 w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400 rounded-full mt-2 opacity-80" />
        </h1>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center px-5 py-1.5 rounded-full text-sm sm:text-base font-bold bg-slate-200/80 text-slate-700 border border-slate-300/60 shadow-sm">
            Habit Tracker
          </span>
          <PWAInstallButton />
        </div>
      </header>

      {/* Ringkasan Progres Keseluruhan */}
      <ProgressSummary
        habits={habits}
        habitTotals={habitTotals}
        overallChecked={overallChecked}
        totalCheckboxes={totalCheckboxes}
        overallPercent={overallPercent}
        onOpenAdd={() => setIsAddOpen(true)}
        onOpenEdit={() => setIsEditOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
        onOpenReset={() => setIsResetOpen(true)}
      />

      {/* 3 Blok Tabel (1-30, 31-60, 61-90) */}
      <main className="space-y-8">
        {BLOCKS.map((block) => (
          <HabitBlockTable
            key={block.id}
            block={block}
            habits={habits}
            progressState={progressState}
            onToggle={handleToggleCheck}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="text-center mt-12 text-xs sm:text-sm text-slate-500">
        <p>
          Tips: Gunakan aturan <strong>&ldquo;jangan bolong dua kali&rdquo;</strong> untuk menjaga
          konsistensi selama 90 hari.
        </p>
      </footer>

      {/* Modals */}
      <AddHabitModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddHabit}
      />

      <EditHabitModal
        isOpen={isEditOpen}
        habits={habits}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveHabits}
        onRequestDelete={(habit) => setHabitPendingDelete(habit)}
      />

      <DeleteHabitModal
        habit={habitPendingDelete}
        onCancel={() => setHabitPendingDelete(null)}
        onConfirm={handleConfirmDeleteHabit}
      />

      <BackupModal
        isOpen={isBackupOpen}
        habits={habits}
        progressState={progressState}
        onClose={() => setIsBackupOpen(false)}
        onRestore={handleRestoreBackup}
      />

      <ResetProgressModal
        isOpen={isResetOpen}
        totalCheckboxes={totalCheckboxes}
        onClose={() => setIsResetOpen(false)}
        onConfirm={handleResetAll}
      />

      {/* Indikator Mode Offline */}
      <OfflineIndicator />
    </div>
  );
}
