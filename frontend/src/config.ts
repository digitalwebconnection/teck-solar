export const API_URL = import.meta.env.VITE_API_URL || "";

/**
 * Master switch for Blog & Admin Panel routes and navigation links.
 * Set to `true` to re-enable Blog and Admin.
 */
export const ENABLE_BLOG_ADMIN = false;

export default { API_URL, ENABLE_BLOG_ADMIN };
