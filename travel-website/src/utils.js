export const HOST = "http://localhost:5000";
export const API = `${HOST}/api`;
export const U = (id, w = 700) => `https://images.unsplash.com/${id}?w=${w}`;
export const PER_PAGE = 9; // 3 cards per row x 3 rows
export const money = (n) => `₹${Number(n).toLocaleString()}`;
export const slicePage = (list, page) => list.slice((page - 1) * PER_PAGE, page * PER_PAGE);