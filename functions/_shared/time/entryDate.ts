const SHANGHAI_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const getShanghaiEntryDate = (input?: string) => {
  const isPlainDate = typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input);
  const date = input ? new Date(isPlainDate ? `${input}T12:00:00` : input) : new Date();

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return SHANGHAI_FORMATTER.format(date);
};

export const getShanghaiNowIso = () =>
  new Date(
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date()).replace(' ', 'T'),
  ).toISOString();
