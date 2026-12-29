import React, { useMemo } from 'react';
import { Check } from 'lucide-react';
import type { DayBlock, Habit, ProgressState } from '../types/habit';

interface HabitBlockTableProps {
  block: DayBlock;
  habits: Habit[];
  progressState: ProgressState;
  onToggle: (habitId: string, day: number) => void;
}

export const HabitBlockTable: React.FC<HabitBlockTableProps> = ({
  block,
  habits,
  progressState,
  onToggle,
}) => {
  const days = useMemo(() => {
    const list: number[] = [];
    for (let day = block.startDay; day <= block.endDay; day++) {
      list.push(day);
    }
    return list;
  }, [block.startDay, block.endDay]);

  const blockTotal = habits.length * 30;

  const { blockChecked, perHabitCounts } = useMemo(() => {
    let total = 0;
    const counts: Record<string, number> = {};
    habits.forEach((habit) => {
      let count = 0;
      for (const day of days) {
        if (progressState[`${habit.id}_${day}`]) {
          count++;
          total++;
        }
      }
      counts[habit.id] = count;
    });
    return { blockChecked: total, perHabitCounts: counts };
  }, [days, habits, progressState]);

  const blockPercent = blockTotal > 0 ? Math.round((blockChecked / blockTotal) * 100) : 0;

  return (
    <section className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
      {/* Header Kartu Blok */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <h3 className="text-base sm:text-lg font-bold text-slate-800">{block.title}</h3>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <span className="text-slate-500 font-medium">Progres blok:</span>
          <div className="w-24 sm:w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${blockPercent}%` }}
            />
          </div>
          <span className="font-bold text-slate-700 min-w-[68px] text-right">
            {blockChecked} / {blockTotal}
          </span>
        </div>
      </div>

      {/* Wrapper Tabel Responsif (Scroll Horizontal) */}
      <div className="table-scroll overflow-x-auto w-full">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-100/90">
              <th
                className="sticky-col-1 bg-slate-100 px-2 py-2.5 text-center text-xs font-bold text-slate-700 border-b border-r border-slate-200 w-[36px] sm:w-[44px] min-w-[36px] sm:min-w-[44px]"
                rowSpan={2}
              >
                No.
              </th>
              <th
                className="sticky-col-2 bg-slate-100 px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-700 border-b border-r border-slate-200 min-w-[165px] sm:min-w-[210px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.06)]"
                rowSpan={2}
              >
                Kebiasaan
              </th>
              <th
                className="px-2 py-1.5 text-center text-xs sm:text-sm font-bold text-slate-800 border-b border-slate-200 tracking-wide"
                colSpan={30}
              >
                {block.title}
              </th>
              <th
                className="px-3 py-2.5 text-center text-xs font-bold text-slate-700 border-b border-l border-slate-200 min-w-[60px]"
                rowSpan={2}
              >
                Total
              </th>
            </tr>
            <tr className="bg-slate-50">
              {days.map((day) => (
                <th
                  key={day}
                  className="px-1 py-2 text-center text-[11px] font-bold text-slate-600 border-b border-l border-slate-200 min-w-[32px]"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.length === 0 ? (
              <tr>
                <td
                  colSpan={33}
                  className="px-4 py-8 text-center text-sm text-slate-500 bg-white"
                >
                  Belum ada kebiasaan. Klik <strong>Tambah Kebiasaan</strong> untuk memulai.
                </td>
              </tr>
            ) : (
              habits.map((habit, index) => {
                const rowBgClass = index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50';
                const habitInBlock = perHabitCounts[habit.id] ?? 0;

                return (
                  <tr
                    key={habit.id}
                    className={`${rowBgClass} hover:bg-emerald-50/30 transition-colors`}
                  >
                    <td
                      className={`sticky-col-1 ${rowBgClass} px-2 py-2.5 text-center text-xs sm:text-sm font-semibold text-slate-600 border-b border-r border-slate-200`}
                    >
                      {index + 1}.
                    </td>
                    <td
                      className={`sticky-col-2 ${rowBgClass} px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 border-b border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.06)]`}
                    >
                      {habit.name}
                    </td>

                    {days.map((day) => {
                      const key = `${habit.id}_${day}`;
                      const isChecked = Boolean(progressState[key]);
                      return (
                        <td
                          key={key}
                          className="p-1 text-center border-b border-l border-slate-100"
                        >
                          <button
                            type="button"
                            aria-label={`${habit.name} - Hari ${day}`}
                            aria-pressed={isChecked}
                            title={`${habit.name} • Hari ${day}`}
                            onClick={() => onToggle(habit.id, day)}
                            className={`check-btn w-6 h-6 mx-auto rounded-md border-2 flex items-center justify-center cursor-pointer ${
                              isChecked
                                ? 'checked'
                                : 'bg-white border-slate-300 hover:border-emerald-400 text-transparent'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </button>
                        </td>
                      );
                    })}

                    <td
                      className={`px-2 py-2.5 text-center text-xs font-bold border-b border-l border-slate-200 ${
                        habitInBlock === 30
                          ? 'text-emerald-600 bg-emerald-50/50'
                          : 'text-slate-600'
                      }`}
                    >
                      {habitInBlock}/30
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
