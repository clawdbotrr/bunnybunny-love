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
  const homeDescription =
    themeMode === 'midnight' ? siteCopy.homeDescription.midnight : siteCopy.homeDescription.day;
  const welcomeHome = themeMode === 'midnight' ? systemCopy.welcomeHome.midnight : systemCopy.welcomeHome.day;
  const noteTitle = isGuest
    ? siteCopy.homeNotes.guestTitle
    : isOwner
      ? siteCopy.homeNotes.ownerTitle
      : siteCopy.homeNotes.memberTitle;
  const noteBody = isGuest
    ? siteCopy.homeNotes.guestBody
    : isOwner
      ? siteCopy.homeNotes.ownerBody
      : siteCopy.homeNotes.memberBody;
  const ritualTitle = themeMode === 'midnight' ? siteCopy.homeNotes.midnightTitle : siteCopy.homeNotes.dayTitle;
  const ritualBody = themeMode === 'midnight' ? siteCopy.homeNotes.midnightBody : siteCopy.homeNotes.dayBody;
  const arrivalHint =
    unlockMethod === 'magic-link'
      ? siteCopy.homeNotes.magicLinkArrival
      : unlockMethod === 'passcode'
        ? siteCopy.homeNotes.passcodeArrival
        : null;

  return (
    <PageShell
      className="page-shell--home"
      eyebrow={siteCopy.logoText}
      title={welcomeHome}
      description={homeDescription}
      actions={
        <div className="home-action-row">
          <SoftButton>{primaryAction}</SoftButton>
          <RibbonTag tone="muted">{siteCopy.roleStatus[authRole]}</RibbonTag>
          <RibbonTag tone={themeMode === 'midnight' ? 'glow' : 'accent'}>
            {themeMode === 'midnight' ? siteCopy.homeModeLabel.midnight : siteCopy.homeModeLabel.day}
          </RibbonTag>
        </div>
      }
      aside={<HomeHero />}
    >
      <div className="page-cards page-cards--two">
        <SurfaceCard variant="gift" className="home-note-card">
          <RibbonTag tone={isGuest ? 'muted' : isOwner ? 'opened' : 'accent'}>
            {isGuest ? systemCopy.visitorMode : systemCopy.unlockPrompt.success}
          </RibbonTag>
          <h2>{noteTitle}</h2>
          <p>{noteBody}</p>
          {arrivalHint ? <p className="home-note-card__meta">{arrivalHint}</p> : null}
          {!isGuest ? (
            <SoftButton variant="secondary" onClick={() => void signOut()}>
              {siteCopy.homeNotes.signOutLabel}
            </SoftButton>
          ) : null}
        </SurfaceCard>

        {isOwner ? (
          <OwnerInvitePanel />
        ) : (
          <SurfaceCard variant={themeMode === 'midnight' ? 'glow' : 'panel'} className="home-ritual-card">
            <RibbonTag tone={themeMode === 'midnight' ? 'glow' : 'accent'}>
              {themeMode === 'midnight' ? siteCopy.homeModeLabel.midnight : siteCopy.homeModeLabel.day}
            </RibbonTag>
            <h2>{ritualTitle}</h2>
            <p>{ritualBody}</p>
            <p className="home-note-card__meta">{siteCopy.globalHints.softPrompt}</p>
          </SurfaceCard>
        )}
      </div>
    </PageShell>
  );
}
