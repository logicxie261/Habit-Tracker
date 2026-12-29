import React from 'react';
import { Plus, Pencil, Trash2, Download } from 'lucide-react';
import type { Habit } from '../types/habit';

interface ProgressSummaryProps {
  habits: Habit[];
  habitTotals: Record<string, number>;
  overallChecked: number;
  totalCheckboxes: number;
  overallPercent: number;
  onOpenAdd: () => void;
  onOpenEdit: () => void;
  onOpenBackup: () => void;
  onOpenReset: () => void;
}

export const ProgressSummary: React.FC<ProgressSummaryProps> = ({
  habits,
  habitTotals,
  overallChecked,
  totalCheckboxes,
  overallPercent,
  onOpenAdd,
  onOpenEdit,
  onOpenBackup,
  onOpenReset,
}) => {
  return (
    <section className="bg-white/95 backdrop-blur rounded-2xl shadow-lg border border-slate-200/80 p-5 sm:p-6 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Progres Keseluruhan</h2>
          <p className="text-sm text-slate-500">Tersimpan otomatis di perangkat ini</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
              {overallPercent}%
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-500">
              <span className="text-slate-800 font-bold">{overallChecked}</span> /{' '}
              <span>{totalCheckboxes}</span> ceklis
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      {/* Mini Statistik & Tombol Aksi */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
          {habits.map((habit, idx) => {
            const count = habitTotals[habit.id] ?? 0;
            const isDone = count === 90;
            return (
              <span
                key={habit.id}
                title={habit.name}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                  isDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="font-bold">#{idx + 1}</span>
                <span>{count}/90</span>
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Tambah Kebiasaan
          </button>
          <button
            type="button"
            onClick={onOpenEdit}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            Edit Kebiasaan
          </button>
          <button
            type="button"
            onClick={onOpenBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Cadangkan
          </button>
          <button
            type="button"
            onClick={onOpenReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Reset Semua Progres
          </button>
        </div>
      </div>
    </section>
  );
};
