/**
 * Global cart sync for WebView tabs.
 * - `version` bumps on real add-to-cart (per-tab handler).
 * - `seenByTab` tracks which version each tab last matched (survives screen remounts).
 * - `suppressCartSignalUntil` ignores noisy cart_updated messages right after a stale-tab reload.
 */
export const cartState = {
  version: 0,
  seenByTab: {} as Record<string, number>,
  suppressCartSignalUntil: 0,
};
