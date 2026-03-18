export const json = <T>(data: T, init: ResponseInit = {}) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      ...init.headers,
    },
  });

export const errorJson = (status: number, message: string, code: string) =>
  json(
    {
      ok: false,
      error: {
        code,
        message,
      },
    },
    { status },
  );
