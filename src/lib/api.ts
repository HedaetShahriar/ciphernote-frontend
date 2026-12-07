import { refreshSession } from "./http";
import * as auth from "./services/auth";
import * as notes from "./services/notes";
import * as posts from "./services/posts";
import * as users from "./services/users";

export {
  ApiError,
  clearAccessToken,
  getAccessToken,
  getErrorMessage,
  getFieldErrors,
  onSessionExpired,
  refreshSession,
} from "./http";

export const api = {
  auth: {
    login: auth.login,
    register: auth.register,
    logout: auth.logout,
    me: auth.me,
    refresh: refreshSession,
  },
  notes: {
    list: notes.listNotes,
    get: notes.getNote,
    create: notes.createNote,
    update: notes.updateNote,
    delete: notes.deleteNote,
  },
  users: {
    list: users.listUsers,
    get: users.getUser,
    create: users.createUser,
    update: users.updateUser,
    delete: users.deleteUser,
    groupedByInterests: users.usersGroupedByInterests,
  },
  posts: {
    listByUser: posts.listPostsByUser,
    create: posts.createPost,
    get: posts.getPost,
  },
};
