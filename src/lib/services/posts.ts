import { request } from "../http";
import type { PagedResult, Post, PostInput } from "../types";

import { paged, paginationQuery } from "./pagination";

export const listPostsByUser = async (
  userId: string,
  page = 1,
  limit = 6,
): Promise<PagedResult<Post>> => {
  const envelope = await request<Post[]>(
    `/users/${userId}/posts${paginationQuery(page, limit)}`,
  );

  return paged(envelope, page, limit);
};

export const createPost = async (input: PostInput): Promise<Post> => {
  const envelope = await request<Post>("/posts", {
    method: "POST",
    body: input,
  });
  return envelope.data;
};

export const getPost = async (id: string): Promise<Post> => {
  const envelope = await request<Post>(`/posts/${id}`);
  return envelope.data;
};
