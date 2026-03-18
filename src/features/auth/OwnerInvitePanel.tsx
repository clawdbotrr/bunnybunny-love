import { useState } from 'react';
import { RibbonTag } from '../../components/RibbonTag';
import { SoftButton } from '../../components/SoftButton';
import { SurfaceCard } from '../../components/SurfaceCard';
import { systemCopy } from '../../content';
import { useAppStore } from '../../store/useAppStore';
import { useOwnerInviteCodes } from './useOwnerInviteCodes';

export function OwnerInvitePanel() {
  const [label, setLabel] = useState('');
  const pushFeedback = useAppStore((state) => state.pushFeedback);
  const { inviteCodes, createdCode, createInviteCode, setInviteCodeActive } = useOwnerInviteCodes();

  return (
    <SurfaceCard variant="panel" className="owner-invite-card">
      <RibbonTag tone="muted">{systemCopy.ownerInvite.title}</RibbonTag>
      <p>{systemCopy.ownerInvite.description}</p>

      <label className="unlock-field">
        <span>{systemCopy.ownerInvite.labelField}</span>
        <input value={label} onChange={(event) => setLabel(event.target.value)} placeholder="strawberry guest" />
      </label>

      <div className="unlock-actions">
        <SoftButton
          onClick={async () => {
            try {
              await createInviteCode(label);
              setLabel('');
              pushFeedback({
                message: systemCopy.feedback.ownerInviteSaveSuccess,
                tone: 'success',
              });
            } catch {
              pushFeedback({
                message: systemCopy.feedback.ownerInviteSaveFailed,
                tone: 'error',
              });
            }
          }}
        >
          {systemCopy.ownerInvite.addLabel}
        </SoftButton>
      </div>

      {createdCode ? (
        <div className="owner-inline-panel">
          <RibbonTag tone="glow">{systemCopy.ownerInvite.newCodeLabel}</RibbonTag>
          <p>{createdCode}</p>
        </div>
      ) : null}

      <div className="owner-inline-panel">
        {inviteCodes.map((code) => (
          <div key={code.id} className="owner-inline-row">
            <div>
              <strong>{code.label || systemCopy.ownerInvite.defaultMemberLabel}</strong>
              <p>{code.is_active ? systemCopy.ownerInvite.activeLabel : systemCopy.ownerInvite.pausedLabel}</p>
            </div>
            <SoftButton
              variant="secondary"
              onClick={async () => {
                try {
                  await setInviteCodeActive(code.id, !code.is_active);
                  pushFeedback({
                    message: systemCopy.feedback.ownerInviteToggleSuccess,
                    tone: 'success',
                  });
                } catch {
                  pushFeedback({
                    message: systemCopy.feedback.ownerInviteToggleFailed,
                    tone: 'error',
                  });
                }
              }}
            >
              {code.is_active ? systemCopy.ownerInvite.pauseLabel : systemCopy.ownerInvite.wakeLabel}
            </SoftButton>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
