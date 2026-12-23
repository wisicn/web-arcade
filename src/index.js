export default {
  /**
   * Fetch handler. With Workers Static Assets, requests are served from
   * ./public automatically; this handler only runs for assets that don't
   * match a file (e.g. a custom 404 fallback).
   */
  async fetch(request, env, ctx) {
    return env.ASSETS.fetch(request);
  },
};
