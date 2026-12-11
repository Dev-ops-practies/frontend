import Cookies from 'js-cookie';
import { User } from '@/types';

export const setAuth = (token: string, user: User) => {
  Cookies.set('token', token, { expires: 7, secure: process.env.NODE_ENV === 'production' });
  Cookies.set('user', JSON.stringify(user), { expires: 7, secure: process.env.NODE_ENV === 'production' });
};

export const getToken = (): string | undefined => {
  return Cookies.get('token');
};

export const getUser = (): User | null => {
  try {
    const userStr = Cookies.get('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch {
    return null;
  }
};

export const clearAuth = () => {
  Cookies.remove('token');
  Cookies.remove('user');
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};