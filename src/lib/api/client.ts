interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
  };
}

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export async function apiRequest<T>(input: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(input, {
      credentials: 'include',
      headers: {
        'content-type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    });
  } catch {
    throw new ApiError('Network is unavailable right now.', 'network_unavailable', 0);
  }

  const payload = (await response.json()) as T & ApiErrorPayload;

  if (!response.ok) {
    throw new ApiError(payload.error?.message ?? 'Request failed.', payload.error?.code ?? 'request_failed', response.status);
  }

  return payload;
}
