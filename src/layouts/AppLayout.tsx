import { Outlet, useLocation } from 'react-router-dom';
import { FeedbackStack } from '../components/FeedbackStack';
import { MainNav } from '../components/MainNav';
import { systemCopy } from '../content';
import { useAutoThemeMode } from '../hooks/useAutoThemeMode';
import { useAuthBootstrap } from '../features/auth';
import { appRoutes } from '../lib/routes';
import { useAppStore } from '../store/useAppStore';

export function AppLayout() {
  useAutoThemeMode();
  useAuthBootstrap();
  const location = useLocation();

  const themeMode = useAppStore((state) => state.themeMode);
  const authRole = useAppStore((state) => state.authRole);
  const totalEntries = useAppStore((state) => state.totalEntries);
  const isSessionChecking = useAppStore((state) => state.isSessionChecking);
  const showDebugPanel = import.meta.env.DEV && authRole === 'owner';
  const isImmersiveWhisper = location.pathname === appRoutes.whisper;

  return (
    <div className={`app-shell theme-${themeMode} ${isImmersiveWhisper ? 'app-shell--immersive' : ''}`}>
      <div className={isImmersiveWhisper ? 'app-nav app-nav--floating' : 'app-nav'}>
        <MainNav />
      </div>
      <FeedbackStack />

      {showDebugPanel && !isImmersiveWhisper ? (
        <details className="debug-panel">
          <summary>{systemCopy.statusBar.debugLabel}</summary>
          <div className="status-bar" aria-label="Application status">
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
          </div>
        </details>
      ) : null}

      <main className={`page-frame ${isImmersiveWhisper ? 'page-frame--immersive' : ''}`.trim()}>
        <Outlet />
      </main>
    </div>
  );
}
