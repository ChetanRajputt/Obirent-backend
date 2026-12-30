export const API_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const AUTH_COOKIE_NAME = "access_token";

export const CATEGORY_ICONS = [
  "electronics",
  "vehicles",
  "furniture",
  "cameras",
  "tools",
  "fashion",
  "sports",
  "events",
] as const;

export const RENTAL_PERIODS = ["hour", "day", "week", "month"] as const;

export const PRODUCT_STATUSES = ["published", "hidden"] as const;

export const MAX_PRODUCT_IMAGES = 5;

export const PRODUCT_SORT_OPTIONS = ["latest", "price_asc", "price_desc"] as const;

export const DEFAULT_PAGE_SIZE = 8;
export const MAX_PAGE_SIZE = 50;