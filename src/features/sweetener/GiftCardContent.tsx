import { sweetenerCopy } from '../../content';
import type { SweetenerApiCard } from '../../lib/api/sweetener';

interface GiftCardContentProps {
  card: SweetenerApiCard;
  viewState: 'locked' | 'wrapped' | 'opened';
}

export function GiftCardContent({ card, viewState }: GiftCardContentProps) {
  if (viewState === 'locked') {
    return <p>{sweetenerCopy.opensAt.replace('{count}', String(card.unlock_count))}</p>;
  }

  if (viewState === 'wrapped') {
    return <p>{sweetenerCopy.preparing}</p>;
  }

  if (card.content_type === 'image') {
    return card.content_url ? (
      <div className="gift-card__media">
        <img src={card.content_url} alt={sweetenerCopy.imageAltLabel} className="gift-card__image" />
        {card.content_text ? <p>{card.content_text}</p> : null}
      </div>
    ) : (
      <p>{sweetenerCopy.emptyImageLabel}</p>
    );
  }

  if (card.content_type === 'link') {
    return card.content_url ? (
      <p>
        <a href={card.content_url} target="_blank" rel="noreferrer">
          {sweetenerCopy.openedLinkLabel}
        </a>
      </p>
    ) : (
      <p>{sweetenerCopy.emptyLinkLabel}</p>
    );
  }

  if (card.content_type === 'playlist') {
    return card.content_url ? (
      <p>
        <a href={card.content_url} target="_blank" rel="noreferrer">
          {sweetenerCopy.openedPlaylistLabel}
        </a>
      </p>
    ) : (
      <p>{sweetenerCopy.emptyLinkLabel}</p>
    );
  }

  return <p>{card.content_text || sweetenerCopy.preparing}</p>;
}
