// Resolve public image paths for both GitHub Pages and Cloudflare Pages.
// GitHub Pages and the fatemi.me subpath use /clock-learning/; the standalone
// Cloudflare Pages project is served from its root.
export function assetPath(path) {
  const base = window.location.pathname.startsWith("/clock-learning/") || window.location.pathname === "/clock-learning"
    ? "/clock-learning/"
    : "/";
  return base + path.replace(/^\/+/, "");
}
