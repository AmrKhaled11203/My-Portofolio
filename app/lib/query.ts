export const buildQuery = (page = 1, limit = 10, search = "") => {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));
  if (search) params.set("search", search);
  return params.toString();
};
