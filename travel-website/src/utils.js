
export const HOST = "https://main-project-5z5w.onrender.com";
export const API = `${HOST}/api`;

export const U = (id, w = 700) =>
  `https://images.unsplash.com/${id}?w=${w}`;

export const PER_PAGE = 9;

export const money = (n) => `₹${Number(n).toLocaleString()}`;

export const slicePage = (list, page) =>
  list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
