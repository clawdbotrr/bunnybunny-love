const SESSION_COOKIE_NAME = 'bunny_session';

export const getSessionCookieName = () => SESSION_COOKIE_NAME;

export const readCookie = (request: Request, name: string) => {
  const cookieHeader = request.headers.get('cookie');

  if (!cookieHeader) {
    return null;
  }

  const parts = cookieHeader.split(';').map((part) => part.trim());
  const match = parts.find((part) => part.startsWith(`${name}=`));

  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
};

export const createSessionCookie = (token: string, expiresAt: string) =>
  `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=${new Date(
    expiresAt,
  ).toUTCString()}`;

export const clearSessionCookie = () =>
  `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=${new Date(0).toUTCString()}`;
