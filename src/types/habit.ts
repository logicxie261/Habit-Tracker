export interface Habit {
  id: string;
  name: string;
}

export interface DayBlock {
  id: string;
  title: string;
  startDay: number;
  endDay: number;
}

export type ProgressState = Record<string, boolean>;

export interface BackupPayload {
  version: number;
  exportedAt: string;
  habits: Habit[];
  progress: ProgressState;
}

export const STORAGE_KEY = 'habit_tracker_90_hari_v1';
export const HABITS_STORAGE_KEY = 'habit_tracker_90_hari_habits_v1';

export const DEFAULT_HABITS: Habit[] = [
  { id: 'h1', name: 'Skincare pagi & malam' },
  { id: 'h2', name: 'Kurangi gula & garam' },
  { id: 'h3', name: 'Minum air putih ±2 liter' },
  { id: 'h4', name: 'Jalan kaki 7.000 langkah' },
  { id: 'h5', name: 'Tidur cukup & teratur' },
];

export const BLOCKS: DayBlock[] = [
  { id: 'b1', title: 'Hari (1 - 30)', startDay: 1, endDay: 30 },
  { id: 'b2', title: 'Hari (31 - 60)', startDay: 31, endDay: 60 },
  { id: 'b3', title: 'Hari (61 - 90)', startDay: 61, endDay: 90 },
];
