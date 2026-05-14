import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { Prediction } from '../models/thangka';
import { zustandStorage } from '../services/storage';

type AppState = {
  favorites: Prediction[];
  history: Prediction[];
  language: 'en' | 'dz';
  lowConfidenceThreshold: number;
  addPrediction: (prediction: Prediction) => void;
  toggleFavorite: (prediction: Prediction) => void;
  isFavorite: (id: string, createdAt?: string) => boolean;
  clearHistory: () => void;
  setLanguage: (language: 'en' | 'dz') => void;
  setLowConfidenceThreshold: (value: number) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      favorites: [],
      history: [],
      language: 'en',
      lowConfidenceThreshold: 0.65,
      addPrediction: (prediction) =>
        set((state) => ({
          history: [prediction, ...state.history].slice(0, 50),
        })),
      toggleFavorite: (prediction) =>
        set((state) => {
          const exists = state.favorites.some(
            (item) => item.id === prediction.id && item.createdAt === prediction.createdAt,
          );

          return {
            favorites: exists
              ? state.favorites.filter(
                  (item) => !(item.id === prediction.id && item.createdAt === prediction.createdAt),
                )
              : [prediction, ...state.favorites],
          };
        }),
      isFavorite: (id, createdAt) =>
        get().favorites.some((item) => item.id === id && (!createdAt || item.createdAt === createdAt)),
      clearHistory: () => set({ history: [] }),
      setLanguage: (language) => set({ language }),
      setLowConfidenceThreshold: (value) => set({ lowConfidenceThreshold: value }),
    }),
    {
      name: 'thangka-vision-state',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
