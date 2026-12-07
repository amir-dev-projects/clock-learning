// Resolve public image paths for each hosting environment.
// GitHub Pages and fatemi.me serve this app under /clock-learning/.
// The standalone Cloudflare Pages project serves it from the domain root.
export function assetPath(path) {
  const host = window.location.hostname;
  const isSubpathHost =
    host === "amir-dev-projects.github.io" ||
    host === "fatemi.me" ||
    host === "www.fatemi.me";
  const base = isSubpathHost ? "/clock-learning/" : "/";
  return base + path.replace(/^\/+/, "");
}
