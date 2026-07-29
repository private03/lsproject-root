import { env } from "@/config/env";
import { ApiError } from "@/lib/api-error";

type ApiRequestOptions = Omit<RequestInit, "body"> &
  (
    | { body?: BodyInit | null; json?: never }
    | { body?: never; json?: unknown }
  );

async function readApiError(response: Response): Promise<{
  body: unknown;
  message: string;
}> {
  const fallbackMessage = response.statusText || "Unknown API error";

  try {
    const body = (await response.json()) as {
      detail?: string;
      message?: string;
    };

    return {
      body,
      message: body.detail ?? body.message ?? fallbackMessage,
    };
  } catch {
    return { body: undefined, message: fallbackMessage };
  }
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const headers = new Headers(options.headers);

  const { json, body, ...requestOptions } = options;

  if (json !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const url = `${env.apiUrl}${normalizedPath}`;
  const response = await fetch(url, {
    ...requestOptions,
    headers,
    body: json !== undefined ? JSON.stringify(json) : body,
  });

  if (!response.ok) {
    const error = await readApiError(response);

    throw new ApiError(error.message, {
      body: error.body,
      status: response.status,
      statusText: response.statusText,
      url,
    });
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
