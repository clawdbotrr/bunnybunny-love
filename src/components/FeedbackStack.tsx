import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

const FEEDBACK_LIFETIME_MS = 3600;

export function FeedbackStack() {
  const feedbackItems = useAppStore((state) => state.feedbackItems);
  const dismissFeedback = useAppStore((state) => state.dismissFeedback);

  useEffect(() => {
    const timeoutIds = feedbackItems.map((item) =>
      window.setTimeout(() => {
        dismissFeedback(item.id);
      }, FEEDBACK_LIFETIME_MS),
    );

    return () => {
      timeoutIds.forEach((id) => window.clearTimeout(id));
    };
  }, [dismissFeedback, feedbackItems]);

  if (feedbackItems.length === 0) {
    return null;
  }

  return (
    <div className="feedback-stack" aria-live="polite" aria-label="Gentle feedback">
      {feedbackItems.map((item) => (
        <div key={item.id} className={`feedback-toast feedback-toast--${item.tone}`}>
          <p>{item.message}</p>
          <button type="button" className="feedback-toast__dismiss" onClick={() => dismissFeedback(item.id)} aria-label="Dismiss message">
            x
          </button>
        </div>
      ))}
    </div>
  );
}
