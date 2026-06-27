export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.wommat.app";
export const APP_STORE_URL = "https://apps.apple.com/app/wommat/id0000000000";

export function getStoreUrl(): string | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || (navigator as any).vendor || "";
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  if (/iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream)
    return APP_STORE_URL;
  return null;
}

export function handleDownloadClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  forced?: "ios" | "android",
) {
  const target = forced === "ios"
    ? APP_STORE_URL
    : forced === "android"
      ? PLAY_STORE_URL
      : getStoreUrl();
  if (target) {
    e.preventDefault();
    window.location.href = target;
  }
}
