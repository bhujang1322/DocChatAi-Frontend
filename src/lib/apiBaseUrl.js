const FALLBACK_API_BASE_URL = "https://doc-chat-ai-backend.vercel.app"

function normalizeBaseUrl(value) {
  return value.trim().replace(/\/+$/, "")
}

function isLocalhostUrl(value) {
  return /^(https?:\/\/)?(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(\/|$)/i.test(value)
}

export function getApiBaseUrl() {
  const envValue = import.meta.env.VITE_API_BASE_URL
  const candidate = normalizeBaseUrl(envValue || FALLBACK_API_BASE_URL)

  if (import.meta.env.PROD && isLocalhostUrl(candidate)) {
    return FALLBACK_API_BASE_URL
  }

  return candidate
}

