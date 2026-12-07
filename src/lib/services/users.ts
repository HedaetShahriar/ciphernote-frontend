import { request } from "../http";
import type {
  CreateUserInput,
  InterestGroup,
  PagedResult,
  UpdateUserInput,
  User,
} from "../types";

import { paged, paginationQuery } from "./pagination";

export const listUsers = async (
  page = 1,
  limit = 8,
): Promise<PagedResult<User>> => {
  const envelope = await request<User[]>(
    `/users${paginationQuery(page, limit)}`,
  );
  return paged(envelope, page, limit);
};

export const getUser = async (id: string): Promise<User> => {
  const envelope = await request<User>(`/users/${id}`);
  return envelope.data;
};

export const createUser = async (input: CreateUserInput): Promise<User> => {
  const envelope = await request<User>("/users", {
    method: "POST",
    body: input,
  });
  return envelope.data;
};

export const updateUser = async (
  id: string,
  input: UpdateUserInput,
): Promise<User> => {
  const envelope = await request<User>(`/users/${id}`, {
    method: "PATCH",
    body: input,
  });
  return envelope.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await request<{ id: string }>(`/users/${id}`, { method: "DELETE" });
};

interface GroupedInterestsOptions {
  usersPage?: number;
  usersLimit?: number;
  interest?: string;
}

export const usersGroupedByInterests = async (
  page = 1,
  limit = 9,
  {
    usersPage = 1,
    usersLimit = 10,
    interest,
  }: GroupedInterestsOptions = {},
): Promise<PagedResult<InterestGroup>> => {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    usersPage: String(usersPage),
    usersLimit: String(usersLimit),
  });

  if (interest) query.set("interest", interest);

  const envelope = await request<InterestGroup[]>(
    `/users/grouped-by-interests?${query.toString()}`,
  );

  return paged(envelope, page, limit);
};
