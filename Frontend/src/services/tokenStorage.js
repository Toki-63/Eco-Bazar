// Isolated token handling. Swap for httpOnly cookies later if the backend uses them.
const KEY = 'ecobazar_token';
export const tokenStorage = {
  get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
  set: (t) => { try { localStorage.setItem(KEY, t); } catch { /* ignore */ } },
  clear: () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } },
};
