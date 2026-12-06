export function getApiBaseUrl() {
  return (import.meta as any).env?.VITE_API_BASE_URL ?? '';
}

export function jsonFetch<T>(
  url: string,
  opts?: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: unknown;
    token?: string;
  }
): Promise<T> {
  const headers: Record<string, string> = {
    ...(opts?.token ? { Authorization: `Bearer ${opts.token}` } : {}),
  };

  const init: RequestInit = {
    method: opts?.method ?? 'GET',
    headers,
  };

  if (opts?.body !== undefined) {
    (headers as any)['content-type'] = 'application/json';
    init.body = JSON.stringify(opts.body);
  }

  return fetch(url, init).then(async (r) => {
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      // eslint-disable-next-line @typescript-eslint/no-throw-literal
      throw data;
    }
    return data as T;
  });
}

