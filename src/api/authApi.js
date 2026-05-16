import { STORAGE_KEYS, readStorage, writeStorage } from './storage.js';
import { createId } from '../utils/id.js';
import { getCookie, removeCookie, setCookie } from '../utils/cookie.js';

const TOKEN_COOKIE_NAME = 'quiz_token';

function createToken() {
  return createId('token');
}

export function getUsers() {
  return readStorage(STORAGE_KEYS.users, []);
}

export function registerUser({ fullName, email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const isEmailExisted = users.some((user) => user.email === normalizedEmail);

  if (isEmailExisted) {
    throw new Error('Email này đã được đăng ký.');
  }

  const newUser = {
    id: createId('user'),
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    token: createToken(),
  };

  writeStorage(STORAGE_KEYS.users, [...users, newUser]);
  setCookie(TOKEN_COOKIE_NAME, newUser.token, 7);

  return sanitizeUser(newUser);
}

export function loginUser({ email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find(
    (item) => item.email === normalizedEmail && item.password === password
  );

  if (!user) {
    throw new Error('Email hoặc mật khẩu không đúng.');
  }

  const nextToken = createToken();
  const nextUsers = users.map((item) =>
    item.id === user.id ? { ...item, token: nextToken } : item
  );
  const nextUser = { ...user, token: nextToken };

  writeStorage(STORAGE_KEYS.users, nextUsers);
  setCookie(TOKEN_COOKIE_NAME, nextToken, 7);

  return sanitizeUser(nextUser);
}

export function getCurrentUser() {
  const token = getCookie(TOKEN_COOKIE_NAME);

  if (!token) return null;

  const users = getUsers();
  const user = users.find((item) => item.token === token);

  return user ? sanitizeUser(user) : null;
}

export function logoutUser() {
  removeCookie(TOKEN_COOKIE_NAME);
}

export function sanitizeUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    token: user.token,
  };
}
