// Settings that differ between upstream Farmhand and our site. Kept in one
// file so the brand rename and future feature switches are one-line changes.
export const siteConfig = {
  brandName:
    (import.meta.env?.VITE_BRAND_NAME as string | undefined) || 'FARMNAME',
  homeUrl: '/',
  // Online play needs a tracker and Redis-backed API we don't run.
  onlineEnabled: false,
  // Farmhand Shuffle is a wager card game; not offered on our site.
  shuffleEnabled: false,
}
