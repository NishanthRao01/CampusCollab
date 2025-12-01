const ACCESS_KEY = 'campuscollab_access';

export const saveToken = (token) => {
  if (!token) return;
  localStorage.setItem(ACCESS_KEY, token);
};

export const getToken = () => localStorage.getItem(ACCESS_KEY);

export const clearToken = () => localStorage.removeItem(ACCESS_KEY);

