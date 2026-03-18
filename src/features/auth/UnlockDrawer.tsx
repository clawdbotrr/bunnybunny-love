import { useState } from 'react';
import { systemCopy } from '../../content';
import { useAuthActions } from './useAuthActions';
import { RibbonTag } from '../../components/RibbonTag';
import { SoftButton } from '../../components/SoftButton';
import { SurfaceCard } from '../../components/SurfaceCard';

export function UnlockDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [passcode, setPasscode] = useState('');
  const { unlock } = useAuthActions();

  const handleUnlock = async () => {
    try {
      const result = await unlock({ passcode });

      if (result) {
        setPasscode('');
        setIsOpen(false);
        return;
      }
    } catch {
      // Feedback is already published by useAuthActions.
    }
  };

  return (
    <div className="unlock-drawer">
      <button
        type="button"
        className="lockhole-button"
        aria-label={systemCopy.unlockPrompt.drawer}
        onClick={() => setIsOpen((current) => !current)}
      />

      {isOpen ? (
        <SurfaceCard as="section" variant="panel" className="unlock-panel">
          <RibbonTag tone="muted">{systemCopy.unlockPrompt.helper}</RibbonTag>
          <label className="unlock-field">
            <span>{systemCopy.unlockPrompt.drawer}</span>
            <input
              value={passcode}
              onChange={(event) => setPasscode(event.target.value)}
              placeholder={systemCopy.unlockPrompt.input}
            />
          </label>

          <div className="unlock-actions">
            <SoftButton onClick={handleUnlock}>{systemCopy.unlockPrompt.submit}</SoftButton>
            <SoftButton variant="secondary" onClick={() => setIsOpen(false)}>
              {systemCopy.unlockPrompt.close}
            </SoftButton>
          </div>
        </SurfaceCard>
      ) : null}
    </div>
  );
}
