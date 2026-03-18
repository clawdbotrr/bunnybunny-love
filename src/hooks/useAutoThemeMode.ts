import { useEffect } from 'react';
import type { ThemeMode } from '../types/app';
import { useAppStore } from '../store/useAppStore';

const getThemeModeFromTime = (date: Date): ThemeMode => {
  const hour = date.getHours();

  return hour >= 22 || hour < 5 ? 'midnight' : 'day';
};

export function useAutoThemeMode() {
  const setThemeMode = useAppStore((state) => state.setThemeMode);
  const themeMode = useAppStore((state) => state.themeMode);

  useEffect(() => {
    const syncTheme = () => {
      setThemeMode(getThemeModeFromTime(new Date()));
    };

    syncTheme();

    const intervalId = window.setInterval(syncTheme, 60_000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [setThemeMode]);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);
}
