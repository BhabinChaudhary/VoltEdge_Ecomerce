export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<{ success: true; data: T } | { success: false; error: string }> {
  const res = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    return {
      success: false,
      error: json.error ?? res.statusText ?? "Request failed",
    };
  }
  return { success: true, data: json.data as T };
}
