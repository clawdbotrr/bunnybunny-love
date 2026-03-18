import { requireOwnerSession } from '../../../_shared/auth/owner';
import { getDatabase } from '../../../_shared/db/database';
import { errorJson, json } from '../../../_shared/responses/json';
import type { Env } from '../../../_shared/types/env';

interface GiftCardPatchBody {
  title?: string;
  content_text?: string;
  content_url?: string;
  content_type?: 'text' | 'link' | 'image' | 'playlist';
  status?: 'draft' | 'published';
}

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const giftCardId = params.id;

  if (!giftCardId) {
    return errorJson(400, 'Gift card id is required.', 'missing_gift_card_id');
  }

  const body = (await request.json()) as GiftCardPatchBody;
  const nextContentType = body.content_type ?? null;

  if (nextContentType && !['text', 'link', 'image', 'playlist'].includes(nextContentType)) {
    return errorJson(400, 'Gift content type is invalid.', 'invalid_gift_content_type');
  }

  await getDatabase(env)
    .prepare(
      `
        UPDATE gift_cards
        SET
          title = COALESCE(?, title),
          content_text = COALESCE(?, content_text),
          content_url = COALESCE(?, content_url),
          content_type = COALESCE(?, content_type),
          status = COALESCE(?, status),
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `,
    )
    .bind(body.title ?? null, body.content_text ?? null, body.content_url ?? null, nextContentType, body.status ?? null, giftCardId)
    .run();

  return json({
    ok: true,
    managedBy: session.user.userId,
  });
};
