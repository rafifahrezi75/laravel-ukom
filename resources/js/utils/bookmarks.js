const KEY = "inkel_bookmarks";

export const getBookmarkIds = () => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

export const isBookmarked = (id) => getBookmarkIds().includes(String(id));

export const toggleBookmark = (id) => {
  const sid = String(id);
  const current = getBookmarkIds();
  const next = current.includes(sid)
    ? current.filter((item) => item !== sid)
    : [sid, ...current];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next.includes(sid);
};
