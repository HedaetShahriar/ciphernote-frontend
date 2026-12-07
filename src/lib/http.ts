import type { ApiEnvelope, AuthPayload } from "./types";

const API_ROOT = "/api/v1";
const REQUEST_ERROR =
  "Unable to reach Ciphernote. Make sure the API is running, then try again.";

let accessToken: string | null = null;
let sessionEpoch = 0;
let refreshPromise: Promise<AuthPayload | null> | null = null;

const sessionExpiredListeners = new Set<() => void>();

export class ApiError extends Error {
  status: number;
  details: unknown[] | null;

  constructor(message: string, status = 0, details: unknown[] | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export const onSessionExpired = (listener: () => void): (() => void) => {
  sessionExpiredListeners.add(listener);
  return () => {
    sessionExpiredListeners.delete(listener);
  };
};

const notifySessionExpired = (): void => {
  sessionExpiredListeners.forEach((listener) => listener());
};

export const getAccessToken = (): string | null => accessToken;

export const clearAccessToken = (): void => {
  sessionEpoch += 1;
  accessToken = null;
};

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
  allowRefresh?: boolean;
}

const readEnvelope = async <T>(
  response: Response,
): Promise<ApiEnvelope<T> | null> => {
  const text = await response.text();

  if (!text) return null;

  try {
    return JSON.parse(text) as ApiEnvelope<T>;
  } catch {
    return null;
  }
};

const sendRequest = async (
  path: string,
  options: RequestOptions,
): Promise<Response> => {
  const { method = "GET", body, auth = true } = options;
  const headers = new Headers({ Accept: "application/json" });

  if (body !== undefined) headers.set("Content-Type", "application/json");
  if (auth && accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  try {
    return await fetch(`${API_ROOT}${path}`, {
      method,
      headers,
      credentials: "include",
      cache: "no-store",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(REQUEST_ERROR);
  }
};

export const request = async <T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiEnvelope<T>> => {
  const { auth = true, allowRefresh = true } = options;
  const epochAtStart = sessionEpoch;
  const tokenAtStart = accessToken;

  let response = await sendRequest(path, options);

  if (response.status === 401 && allowRefresh && auth) {
    let refreshed: AuthPayload | null = null;

    try {
      refreshed = await refreshSession();
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError("Could not restore your session. Try again.");
    }

    if (refreshed) {
      response = await sendRequest(path, options);
    } else {
      if (tokenAtStart && epochAtStart === sessionEpoch) {
        notifySessionExpired();
      }

      throw new ApiError(
        "Your session has ended. Sign in again to continue.",
        401,
      );
    }
  }

  const envelope = await readEnvelope<T>(response);

  if (!response.ok) {
    throw new ApiError(
      envelope?.message || `Request failed with status ${response.status}.`,
      response.status,
      envelope?.errors ?? null,
    );
  }

  if (!envelope) {
    throw new ApiError(
      "The server returned an unexpected response.",
      response.status,
    );
  }

  if (!envelope.success) {
    throw new ApiError(
      envelope.message || "The request could not be completed.",
      response.status,
      envelope.errors,
    );
  }

  return envelope;
};

export const refreshSession = (): Promise<AuthPayload | null> => {
  if (refreshPromise) return refreshPromise;

  const epochAtStart = sessionEpoch;

  refreshPromise = (async () => {
    let response: Response;

    try {
      response = await fetch(`${API_ROOT}/auth/refresh`, {
        method: "POST",
        credentials: "include",
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    } catch {
      throw new ApiError(REQUEST_ERROR);
    }

    if (response.status === 401) {
      if (epochAtStart === sessionEpoch) accessToken = null;
      return null;
    }

    const envelope = await readEnvelope<AuthPayload>(response);

    if (!response.ok || !envelope?.success) {
      throw new ApiError(
        envelope?.message || "Could not restore your session.",
        response.status,
        envelope?.errors ?? null,
      );
    }

    if (epochAtStart !== sessionEpoch) return null;

    accessToken = envelope.data.accessToken;
    return envelope.data;
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
};

export const authenticate = (payload: AuthPayload): AuthPayload => {
  sessionEpoch += 1;
  accessToken = payload.accessToken;
  return payload;
};

interface ValidationIssue {
  path?: unknown[];
  message?: string;
}

const isValidationIssue = (value: unknown): value is ValidationIssue =>
  typeof value === "object" && value !== null && "message" in value;

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.message === "Validation failed" && Array.isArray(error.details)) {
      const issue = error.details.find(isValidationIssue);
      if (issue?.message) return issue.message;
    }

    return error.message;
  }

  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

export const getFieldErrors = (error: unknown): Record<string, string> => {
  if (!(error instanceof ApiError) || !Array.isArray(error.details)) return {};

  const fields: Record<string, string> = {};

  for (const item of error.details) {
    if (!isValidationIssue(item)) continue;

    const key = Array.isArray(item.path) ? item.path[0] : undefined;

    if (typeof key === "string" && item.message && !fields[key]) {
      fields[key] = item.message;
    }
  }

  return fields;
};
