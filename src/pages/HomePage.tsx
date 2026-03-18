import { HomeHero } from '../components/HomeHero';
import { PageShell } from '../components/PageShell';
import { RibbonTag } from '../components/RibbonTag';
import { SoftButton } from '../components/SoftButton';
import { SurfaceCard } from '../components/SurfaceCard';
import { siteCopy, systemCopy } from '../content';
import { OwnerInvitePanel, useAuthActions, useAuthSession } from '../features/auth';
import { useAppStore } from '../store/useAppStore';

export function HomePage() {
  const themeMode = useAppStore((state) => state.themeMode);
  const { authRole, unlockMethod, isGuest, isOwner } = useAuthSession();
  const { signOut } = useAuthActions();
  const primaryAction =
    themeMode === 'midnight' ? siteCopy.homePrimaryAction.midnight : siteCopy.homePrimaryAction.day;
  const welcomeHome = themeMode === 'midnight' ? systemCopy.welcomeHome.midnight : systemCopy.welcomeHome.day;

  return (
    <PageShell
      eyebrow={siteCopy.logoText}
      title={welcomeHome}
      description={siteCopy.globalHints.softPrompt}
      actions={
        <>
          <SoftButton>{primaryAction}</SoftButton>
          <RibbonTag tone="muted">{siteCopy.roleStatus[authRole]}</RibbonTag>
        </>
      }
      aside={<HomeHero />}
    >
      <div className="page-cards page-cards--two">
        <SurfaceCard variant="gift" className="home-note-card">
          <RibbonTag>{isGuest ? systemCopy.visitorMode : systemCopy.unlockPrompt.success}</RibbonTag>
          <p>{systemCopy.noRecordsYet}</p>
          {unlockMethod ? <p>{unlockMethod}</p> : null}
          {!isGuest ? (
            <SoftButton variant="secondary" onClick={() => void signOut()}>
              {systemCopy.status.finished}
            </SoftButton>
          ) : null}
        </SurfaceCard>

        {isOwner ? <OwnerInvitePanel /> : null}
      </div>
    </PageShell>
  );
}
