export const DEMO_USER_STORAGE_KEY = 'resumepilot-demo-user';
export const AUTH_CHANGE_EVENT = 'resumepilot-demo-auth-change';

export function getDemoUser() {
  try {
    const storedUser = window.localStorage.getItem(DEMO_USER_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

export function isDemoAuthenticated() {
  return Boolean(getDemoUser());
}

export function setDemoUser(user) {
  const nextUser = {
    name: user?.name || 'Admin',
    email: user?.email || 'admin@resumepilot.test',
    role: user?.role || 'Workspace Admin',
    loggedInAt: new Date().toISOString(),
  };

  window.localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(nextUser));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  return nextUser;
}

export function clearDemoUser() {
  window.localStorage.removeItem(DEMO_USER_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getSafeRedirectPath(value, fallback = '/dashboard') {
  if (!value || typeof value !== 'string') return fallback;

  try {
    const decoded = decodeURIComponent(value);
    if (!decoded.startsWith('/') || decoded.startsWith('//')) return fallback;
    return decoded;
  } catch {
    return fallback;
  }
}
