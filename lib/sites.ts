export type SiteKey = "white-oak" | "kuhlman";

type SiteConfig = {
  key: SiteKey;
  name: string;
  domains: string[];
  tagline: string;
};

const WHITE_OAK_DOMAIN = process.env.NEXT_PUBLIC_WHITE_OAK_DOMAIN ?? "whiteoakpetmemorials.com";
const KUHLMAN_DOMAIN = process.env.NEXT_PUBLIC_KUHLMAN_DOMAIN ?? "kuhlmanmortuary.com";

export const SITES: Record<SiteKey, SiteConfig> = {
  "white-oak": {
    key: "white-oak",
    name: "White Oak Pet Memorials",
    domains: [WHITE_OAK_DOMAIN, `www.${WHITE_OAK_DOMAIN}`],
    tagline: "Where memory takes root.",
  },
  kuhlman: {
    key: "kuhlman",
    name: "Kuhlman Mortuary",
    domains: [KUHLMAN_DOMAIN, `www.${KUHLMAN_DOMAIN}`],
    tagline: "Compassionate care, for generations.",
  },
};

/** Default site when the host is unknown (localhost, Vercel previews). */
export const DEFAULT_SITE: SiteKey = "white-oak";

/**
 * Resolve a hostname to a site key.
 * Dev convenience: visit kuhlman.localhost:3000 to preview the Kuhlman site.
 */
export function resolveSite(host?: string | null): SiteKey {
  if (!host) return DEFAULT_SITE;
  const hostname = host.split(":")[0].toLowerCase();

  if (hostname === "localhost" || hostname.endsWith(".localhost")) {
    if (hostname.startsWith("kuhlman")) return "kuhlman";
    return DEFAULT_SITE;
  }

  for (const site of Object.values(SITES)) {
    if (site.domains.includes(hostname)) return site.key;
  }
  if (hostname.includes("kuhlman")) return "kuhlman";
  return DEFAULT_SITE;
}
