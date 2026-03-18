INSERT OR IGNORE INTO gift_cards (id, title, unlock_count, status, cover_style, content_type, content_text, content_url)
VALUES
  ('gift_01', 'ribbon note', 3, 'draft', 'ribbon', 'text', 'A folded note rests here until the ribbon loosens.', ''),
  ('gift_02', 'sticker bloom', 10, 'published', 'sticker', 'image', 'A tiny bloom from the drawer wall.', '/sweetener/bloom-sticker.svg'),
  ('gift_03', 'paper promise', 30, 'draft', 'paper', 'text', 'A promise card is waiting to be opened softly.', ''),
  ('gift_04', 'night postcard', 100, 'published', 'sparkle', 'image', 'A midnight postcard tucked behind the felt.', '/sweetener/night-postcard.svg'),
  ('gift_05', 'open softly link', 200, 'draft', 'glass', 'link', 'A quiet link can be pinned here when it is ready.', ''),
  ('gift_06', 'shared playlist', 300, 'draft', 'halo', 'playlist', 'A playlist ribbon can be tied here when the time feels right.', ''),
  ('gift_07', 'anniversary letter', 365, 'draft', 'velvet', 'text', 'The longest letter stays sealed for the last drawer.', '');

UPDATE gift_cards
SET
  title = CASE id
    WHEN 'gift_01' THEN 'ribbon note'
    WHEN 'gift_02' THEN 'sticker bloom'
    WHEN 'gift_03' THEN 'paper promise'
    WHEN 'gift_04' THEN 'night postcard'
    ELSE title
  END,
  unlock_count = CASE id
    WHEN 'gift_01' THEN 3
    WHEN 'gift_02' THEN 10
    WHEN 'gift_03' THEN 30
    WHEN 'gift_04' THEN 100
    ELSE unlock_count
  END,
  status = CASE id
    WHEN 'gift_01' THEN 'draft'
    WHEN 'gift_02' THEN 'published'
    WHEN 'gift_03' THEN 'draft'
    WHEN 'gift_04' THEN 'published'
    ELSE status
  END,
  cover_style = CASE id
    WHEN 'gift_01' THEN 'ribbon'
    WHEN 'gift_02' THEN 'sticker'
    WHEN 'gift_03' THEN 'paper'
    WHEN 'gift_04' THEN 'sparkle'
    ELSE cover_style
  END,
  content_type = CASE id
    WHEN 'gift_01' THEN 'text'
    WHEN 'gift_02' THEN 'image'
    WHEN 'gift_03' THEN 'text'
    WHEN 'gift_04' THEN 'image'
    ELSE content_type
  END,
  content_text = CASE id
    WHEN 'gift_01' THEN 'A folded note rests here until the ribbon loosens.'
    WHEN 'gift_02' THEN 'A tiny bloom from the drawer wall.'
    WHEN 'gift_03' THEN 'A promise card is waiting to be opened softly.'
    WHEN 'gift_04' THEN 'A midnight postcard tucked behind the felt.'
    ELSE content_text
  END,
  content_url = CASE id
    WHEN 'gift_01' THEN ''
    WHEN 'gift_02' THEN '/sweetener/bloom-sticker.svg'
    WHEN 'gift_03' THEN ''
    WHEN 'gift_04' THEN '/sweetener/night-postcard.svg'
    ELSE content_url
  END,
  updated_at = CURRENT_TIMESTAMP
WHERE id IN ('gift_01', 'gift_02', 'gift_03', 'gift_04');
