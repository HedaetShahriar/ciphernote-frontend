import { authenticate, clearAccessToken, request } from "../http";
import type { AuthPayload, User } from "../types";

export const login = async (input: {
  email: string;
  password: string;
}): Promise<AuthPayload> => {
  const envelope = await request<AuthPayload>("/auth/login", {
    method: "POST",
    body: input,
    auth: false,
  });

  return authenticate(envelope.data);
};

export const register = async (input: {
  name: string;
  email: string;
  password: string;
  interests: string[];
}): Promise<AuthPayload> => {
  const envelope = await request<AuthPayload>("/auth/register", {
    method: "POST",
    body: input,
    auth: false,
  });

  return authenticate(envelope.data);
};

export const logout = async (): Promise<void> => {
  try {
    await request<null>("/auth/logout", {
      method: "POST",
      auth: false,
      allowRefresh: false,
    });
  } finally {
    clearAccessToken();
  }
};

export const me = async (): Promise<User> => {
  const envelope = await request<User>("/auth/me");
  return envelope.data;
};
