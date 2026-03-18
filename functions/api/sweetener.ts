import { getSessionFromRequest, getAppStateForUser } from '../_shared/auth/session';
import { getDatabase } from '../_shared/db/database';
import { json } from '../_shared/responses/json';
import { getGiftCardViewState } from '../_shared/sweetener/viewState';
import type { Env, GiftCardRecord } from '../_shared/types/env';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);
  const giftCardResult = await getDatabase(env)
    .prepare(
      `
        SELECT
          id,
          title,
          unlock_count,
          status,
          cover_style,
          content_type,
          content_text,
          content_url,
          updated_at
        FROM gift_cards
        ORDER BY unlock_count ASC
      `,
    )
    .all<GiftCardRecord>();

  const totalEntries = session ? (await getAppStateForUser(env, session.user.userId)).totalEntries : null;

  return json({
    ok: true,
    authRole: session?.user.authRole ?? 'guest',
    totalEntries,
    giftCards: (giftCardResult.results ?? []).map((card) => ({
      ...card,
      viewState: getGiftCardViewState(totalEntries, Number(card.unlock_count), card.status),
    })),
  });
};
