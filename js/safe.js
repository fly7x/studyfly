/**
 * StudyFly safety helpers (Stage 8)
 */

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, """)
    .replace(/'/g, "&#39;");
}

export function safeHttpUrl(url) {
  if (!url || typeof url !== "string") return null;
  try {
    const u = new URL(url, window.location.origin);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.href;
  } catch {
    return null;
  }
}

export async function isLikelyPdf(file) {
  if (!file) return false;
  if (file.type && file.type !== "application/pdf" && file.type !== "application/x-pdf") {
    if (file.type && !file.type.includes("pdf") && file.type !== "") return false;
  }
  if (file.size < 5 || file.size > 80 * 1024 * 1024) return false;
  try {
    const buf = await file.slice(0, 5).arrayBuffer();
    const bytes = new Uint8Array(buf);
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  } catch {
    return false;
  }
}

export function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    if (e?.name === "QuotaExceededError" || e?.code === 22) {
      console.warn("Storage quota exceeded");
      return false;
    }
    console.warn("Storage write failed", e);
    return false;
  }
}

export function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
