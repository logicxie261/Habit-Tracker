import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Download,
  GripVertical,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { BackupPayload, Habit, ProgressState } from '../types/habit';

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string) => void;
}

export const AddHabitModal: React.FC<AddHabitModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setShowError(false);
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setShowError(true);
      inputRef.current?.focus();
      return;
    }
    onAdd(trimmed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 modal-animate">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Tambah Kebiasaan Baru</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="new-habit-input"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Nama Kebiasaan
            </label>
            <input
              ref={inputRef}
              id="new-habit-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (showError) setShowError(false);
              }}
              placeholder="Contoh: Baca buku 15 menit"
              maxLength={80}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            {showError && (
              <p className="text-xs text-rose-600 mt-1.5">Nama kebiasaan tidak boleh kosong.</p>
            )}
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer"
            >
              Simpan Kebiasaan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface EditHabitModalProps {
  isOpen: boolean;
  habits: Habit[];
  onClose: () => void;
  onSave: (updatedHabits: Habit[]) => void;
  onRequestDelete: (habit: Habit) => void;
}

export const EditHabitModal: React.FC<EditHabitModalProps> = ({
  isOpen,
  habits,
  onClose,
  onSave,
  onRequestDelete,
}) => {
  const [draft, setDraft] = useState<Habit[]>([]);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(habits.map((h) => ({ ...h })));
    }
  }, [isOpen, habits]);

  if (!isOpen) return null;

  const moveItem = (index: number, delta: number) => {
    const targetIndex = index + delta;
    if (targetIndex < 0 || targetIndex >= draft.length) return;
    setDraft((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(targetIndex, 0, item);
      return next;
    });
  };

  const handleDragOverRow = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;
    setDraft((prev) => {
      const fromIndex = prev.findIndex((h) => h.id === draggedId);
      const toIndex = prev.findIndex((h) => h.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleSave = () => {
    const sanitized = draft.map((item) => {
      const original = habits.find((h) => h.id === item.id);
      const trimmed = item.name.trim();
      return {
        id: item.id,
        name: trimmed || original?.name || item.name,
      };
    });
    onSave(sanitized);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 modal-animate flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Edit Kebiasaan</h3>
            <p className="text-xs text-slate-500">
              Geser ikon titik-titik atau gunakan panah untuk ubah urutan
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5 overflow-y-auto pr-1 flex-1">
          {draft.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-6">
              Belum ada kebiasaan. Silakan tambah kebiasaan baru.
            </p>
          ) : (
            draft.map((habit, idx) => (
              <div
                key={habit.id}
                draggable
                onDragStart={() => setDraggedId(habit.id)}
                onDragOver={(e) => handleDragOverRow(e, habit.id)}
                onDragEnd={() => setDraggedId(null)}
                className={`flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border transition-all ${
                  draggedId === habit.id
                    ? 'opacity-50 border-emerald-400'
                    : 'border-slate-200'
                }`}
              >
                <div
                  className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 p-1 shrink-0"
                  title="Geser untuk mengubah urutan"
                >
                  <GripVertical className="w-4 h-4" />
                </div>
                <span className="w-5 text-center text-xs font-bold text-slate-500 shrink-0">
                  {idx + 1}.
                </span>
                <input
                  type="text"
                  value={habit.name}
                  maxLength={80}
                  onChange={(e) => {
                    const value = e.target.value;
                    setDraft((prev) =>
                      prev.map((h) => (h.id === habit.id ? { ...h, name: value } : h))
                    );
                  }}
                  className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <div className="flex flex-col gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    title="Geser naik"
                    aria-label="Geser naik"
                    className="p-1 rounded text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === draft.length - 1}
                    title="Geser turun"
                    aria-label="Geser turun"
                    className="p-1 rounded text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestDelete(habit)}
                  title="Hapus kebiasaan"
                  aria-label={`Hapus ${habit.name}`}
                  className="p-2 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-4 mt-4 border-t border-slate-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  );
};

interface DeleteHabitModalProps {
  habit: Habit | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteHabitModal: React.FC<DeleteHabitModalProps> = ({
  habit,
  onCancel,
  onConfirm,
}) => {
  if (!habit) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 modal-animate">
        <h3 className="text-base font-bold text-slate-900 mb-2">Hapus Kebiasaan?</h3>
        <p className="text-sm text-slate-600 mb-5 leading-relaxed">
          Kebiasaan <strong className="text-slate-800">{habit.name}</strong> beserta seluruh
          ceklisnya akan dihapus dari tracker.
        </p>
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-3.5 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-colors cursor-pointer"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

interface ResetProgressModalProps {
  isOpen: boolean;
  totalCheckboxes: number;
  onClose: () => void;
  onConfirm: () => void;
}

export const ResetProgressModal: React.FC<ResetProgressModalProps> = ({
  isOpen,
  totalCheckboxes,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 modal-animate">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Reset Semua Progres?</h3>
        </div>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          Tindakan ini akan menghapus seluruh tanda centang pada{' '}
          <strong>Hari 1 sampai 90</strong> ({totalCheckboxes} kotak), namun daftar kebiasaan
          Anda tetap tersimpan.
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-colors cursor-pointer"
          >
            Ya, Reset Semua
          </button>
        </div>
      </div>
    </div>
  );
};

interface BackupModalProps {
  isOpen: boolean;
  habits: Habit[];
  progressState: ProgressState;
  onClose: () => void;
  onRestore: (habits: Habit[], progress: ProgressState) => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  habits,
  progressState,
  onClose,
  onRestore,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      setFeedback(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleExport = () => {
    const payload: BackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      habits,
      progress: progressState,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `90-hari-challenge-backup-${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setFeedback({ type: 'success', message: 'File cadangan berhasil diunduh.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<BackupPayload>;
      if (
        !parsed ||
        !Array.isArray(parsed.habits) ||
        !parsed.progress ||
        typeof parsed.progress !== 'object'
      ) {
        setFeedback({ type: 'error', message: 'Format file cadangan tidak valid.' });
        return;
      }

      const validHabits: Habit[] = parsed.habits
        .filter(
          (item): item is Habit =>
            Boolean(item) && typeof item.id === 'string' && typeof item.name === 'string'
        )
        .map((item) => ({ id: item.id, name: item.name.trim().slice(0, 80) }))
        .filter((item) => item.name.length > 0);

      if (validHabits.length === 0) {
        setFeedback({
          type: 'error',
          message: 'Tidak ada daftar kebiasaan valid di dalam file.',
        });
        return;
      }

      const validHabitIds = new Set(validHabits.map((h) => h.id));
      const validProgress: ProgressState = {};
      Object.entries(parsed.progress).forEach(([key, val]) => {
        if (!val) return;
        const lastUnderscore = key.lastIndexOf('_');
        if (lastUnderscore === -1) return;
        const habitId = key.slice(0, lastUnderscore);
        const day = Number(key.slice(lastUnderscore + 1));
        if (validHabitIds.has(habitId) && Number.isInteger(day) && day >= 1 && day <= 90) {
          validProgress[key] = true;
        }
      });

      onRestore(validHabits, validProgress);
      setFeedback({ type: 'success', message: 'Data cadangan berhasil dipulihkan.' });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Gagal membaca file JSON. Pastikan file tidak rusak.',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 modal-animate">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-900">Cadangkan & Pulihkan Data</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Simpan file JSON sebagai cadangan agar progres Anda mudah dipindahkan ke perangkat lain.
        </p>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleExport}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Unduh Cadangan (JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Pulihkan dari File JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleImportFile(e)}
            className="hidden"
          />
        </div>

        {feedback && (
          <p
            className={`mt-4 text-xs font-medium px-3 py-2 rounded-lg border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {feedback.message}
          </p>
        )}

        <div className="flex justify-end mt-5 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
