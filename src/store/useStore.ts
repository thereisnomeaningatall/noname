import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TrainingProgram, TrainingLog } from '../models/types';

interface AppState {
  _hasHydrated: boolean;
  program: TrainingProgram | null;
  logs: TrainingLog[];
  setHasHydrated: (v: boolean) => void;
  setProgram: (program: TrainingProgram) => void;
  setWeight: (
    date: string,
    exerciseId: string,
    setNumber: number,
    weight: string,
  ) => void;
  getWeight: (
    date: string,
    exerciseId: string,
    setNumber: number,
  ) => string;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      program: null,
      logs: [],

      setHasHydrated: (v) => set({ _hasHydrated: v }),

      setProgram: (program) => set({ program }),

      setWeight: (date, exerciseId, setNumber, weight) => {
        const logs = get().logs.filter(
          (l) =>
            !(
              l.date === date &&
              l.exerciseId === exerciseId &&
              l.setNumber === setNumber
            ),
        );
        if (weight.trim() !== '') {
          logs.push({ date, exerciseId, setNumber, weight });
        }
        set({ logs });
      },

      getWeight: (date, exerciseId, setNumber) => {
        return (
          get().logs.find(
            (l) =>
              l.date === date &&
              l.exerciseId === exerciseId &&
              l.setNumber === setNumber,
          )?.weight ?? ''
        );
      },
    }),
    {
      name: 'workout-store',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHasHydrated(true);
        }
      },
    },
  ),
);
