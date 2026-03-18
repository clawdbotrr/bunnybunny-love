import { useEffect, useState } from 'react';
import { systemCopy } from '../../content';
import { useAppStore } from '../../store/useAppStore';
import { createInviteCodeRequest, getInviteCodesRequest, patchInviteCodeRequest, type InviteCodeSummary } from '../../lib/api/admin';

export function useOwnerInviteCodes() {
  const [inviteCodes, setInviteCodes] = useState<InviteCodeSummary[]>([]);
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const pushFeedback = useAppStore((state) => state.pushFeedback);

  const refreshInviteCodes = async () => {
    setIsLoading(true);

    try {
      const response = await getInviteCodesRequest();
      setInviteCodes(response.items);
      return response.items;
    } catch {
      pushFeedback({
        message: systemCopy.feedback.ownerInviteSaveFailed,
        tone: 'error',
      });
      throw new Error('invite_code_refresh_failed');
    } finally {
      setIsLoading(false);
    }
  };

  const createInviteCode = async (label?: string) => {
    const response = await createInviteCodeRequest({ label });
    setCreatedCode(response.rawCode);
    await refreshInviteCodes().catch(() => undefined);
    return response.rawCode;
  };

  const setInviteCodeActive = async (id: string, isActive: boolean) => {
    await patchInviteCodeRequest(id, { is_active: isActive });
    await refreshInviteCodes().catch(() => undefined);
  };

  useEffect(() => {
    void refreshInviteCodes().catch(() => undefined);
  }, []);

  return {
    inviteCodes,
    createdCode,
    isLoading,
    createInviteCode,
    setInviteCodeActive,
    refreshInviteCodes,
  };
}
