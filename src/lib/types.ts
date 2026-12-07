export type Role = "User" | "Admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  interests: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  _id: string;
  user: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostAuthor {
  _id: string;
  name: string;
}

export interface Post {
  _id: string;
  author: string | PostAuthor;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface InterestGroupUser {
  _id: string;
  name: string;
  email: string;
  role: Role;
}

export interface InterestGroup {
  _id: string;
  userCount: number;
  users: InterestGroupUser[];
  usersPagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  pagination: Pagination | null;
  errors: unknown[] | null;
}

export interface PagedResult<T> {
  items: T[];
  pagination: Pagination;
}

export interface AuthPayload {
  user: User;
  accessToken: string;
}

export interface NoteInput {
  title: string;
  content: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: Role;
  interests: string[];
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  password?: string;
  currentPassword?: string;
  role?: Role;
  interests?: string[];
}

export interface PostInput {
  title: string;
  content: string;
}
