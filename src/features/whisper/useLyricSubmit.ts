import { getStateRequest } from '../../lib/api/state';
import { saveLyricRequest } from '../../lib/api/whisper';
import { systemCopy } from '../../content';
import { getLocalEntryDateInput } from '../../lib/time/entryDate';
import { useAppStore } from '../../store/useAppStore';
import { getArchiveRequest } from '../../lib/api/archive';
import { useAuthSession } from '../auth';

export function useLyricSubmit() {
  const { canPersistEntries } = useAuthSession();
  const applyServerState = useAppStore((state) => state.applyServerState);
  const setArchiveRecords = useAppStore((state) => state.setArchiveRecords);
  const pushFeedback = useAppStore((state) => state.pushFeedback);

  const submitLyric = async (payload: { title?: string; lyricText: string; themeVariant?: string; isMidnight?: boolean }) => {
    if (!canPersistEntries) {
      return null;
    }

    const result = await saveLyricRequest({
      title: payload.title,
      lyric_text: payload.lyricText,
      entry_date: getLocalEntryDateInput(),
      theme_variant: payload.themeVariant,
      is_midnight: payload.isMidnight,
    });

    const [stateResult, archiveResult] = await Promise.allSettled([getStateRequest(), getArchiveRequest()]);

    if (stateResult.status === 'fulfilled') {
      applyServerState({
        todayCheckedIn: stateResult.value.todayCheckedIn,
        totalEntries: stateResult.value.totalEntries,
        currentEdition: stateResult.value.currentEdition,
        nextUnlock: stateResult.value.nextUnlock,
      });
    } else {
      pushFeedback({
        message: systemCopy.feedback.stateLoadFailed,
        tone: 'error',
      });
    }

    if (archiveResult.status === 'fulfilled') {
      setArchiveRecords(archiveResult.value.items);
    } else {
      pushFeedback({
        message: systemCopy.feedback.archiveLoadFailed,
        tone: 'error',
      });
    }

    return result.entry;
  };

  return {
    submitLyric,
  };
}
