const FALLBACK_APP_URL =
  typeof window !== "undefined" ? `${window.location.origin}/` : "http://localhost:3000/"

function normalizeUrl(value) {
  return value.trim().replace(/\/+$/, "") + "/"
}

export function getAppUrl() {
  const envValue = import.meta.env.VITE_APP_URL

  return normalizeUrl(envValue || FALLBACK_APP_URL)
}

