export const siteConfig = {
  name: "Bikrant J.",
  title: "Bikrant J.",
  description: "My own portfolio where I can post stuffs.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  ogImage: "/og-cover.svg",
  socials: {
    github: {
      href: "https://github.com/bikrantlabs",
      ariaLabel: "Visit Bikrant on Github",
    },
  },
};

export function getAbsoluteUrl(path = "") {
  return `${siteConfig.url}${path}`;
}
