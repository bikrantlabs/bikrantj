export const siteConfig = {
  name: "Bikrant J.",
  title: "Bikrant J.",
  description: "My own portfolio where I can post stuffs.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  ogImage: "/og-cover.svg",
};

export function getAbsoluteUrl(path = "") {
  return `${siteConfig.url}${path}`;
}
