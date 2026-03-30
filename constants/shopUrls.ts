export const SHOP_BASE_URL = "https://giantchemistharbourtown.com.au";
// export const SHOP_BASE_URL = "https://ankush-work.myshopify.com";
export const SHOP_URLS = {
  home: SHOP_BASE_URL,
  products: `${SHOP_BASE_URL}/collections/all`,
  cart: `${SHOP_BASE_URL}/cart`,
  search: `${SHOP_BASE_URL}/search`,
  login: `${SHOP_BASE_URL}/account/login`,
} as const;
