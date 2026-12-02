// Smooth-scroll instance ko poori app mein share karne ke liye.
let instance = null;
export const setLenis = (l) => { instance = l; };
export const getLenis = () => instance;
