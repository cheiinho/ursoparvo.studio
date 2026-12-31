/** Three operators with the same machine. Their colours and corners are in `brands.css`. */
export const BRANDS = ["care", "gym", "office"] as const;
export type Brand = (typeof BRANDS)[number];
