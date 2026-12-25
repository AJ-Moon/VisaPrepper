// The visitor's country as Vercel sees it (app/api/geo), asked once per page
// load and shared by the ad tags. null when unknown or on any error, which
// keeps every tag off.
let country: Promise<string | null> | null = null;

export function visitorCountry(): Promise<string | null> {
  country ??= fetch("/api/geo", { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : null))
    .then((data: { country?: unknown } | null) => (typeof data?.country === "string" ? data.country : null))
    .catch(() => null);
  return country;
}
