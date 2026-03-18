import { Outlet } from 'react-router-dom';
import { FeedbackStack } from '../components/FeedbackStack';
import { MainNav } from '../components/MainNav';
import { systemCopy } from '../content';
import { useAutoThemeMode } from '../hooks/useAutoThemeMode';
import { useAuthBootstrap } from '../features/auth';
import { useAppStore } from '../store/useAppStore';

export function AppLayout() {
  useAutoThemeMode();
  useAuthBootstrap();

  const themeMode = useAppStore((state) => state.themeMode);
  const authRole = useAppStore((state) => state.authRole);
  const totalEntries = useAppStore((state) => state.totalEntries);
  const isSessionChecking = useAppStore((state) => state.isSessionChecking);

  return (
    <div className={`app-shell theme-${themeMode}`}>
      <MainNav />
      <FeedbackStack />

      <header className="status-bar" aria-label="Application status">
        <span>
          {systemCopy.statusBar.themeLabel}: {themeMode}
        </span>
        <span>
          {systemCopy.statusBar.roleLabel}: {authRole}
        </span>
        <span>
          {systemCopy.statusBar.entryLabel}: {totalEntries}
        </span>
        <span>
          {systemCopy.statusBar.sessionLabel}:{' '}
          {isSessionChecking ? systemCopy.statusBar.sessionChecking : systemCopy.statusBar.sessionReady}
        </span>
      </header>

      <main className="page-frame">
        <Outlet />
      </main>
    </div>
  );
}
