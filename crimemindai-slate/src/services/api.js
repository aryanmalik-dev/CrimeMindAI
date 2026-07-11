const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
const CATALYST_URL = import.meta.env.VITE_CATALYST_URL ?? "";

function buildUrl(baseUrl, path) {
  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

async function request(path, options = {}) {
  const method = options.method || "GET";

  const headers = {
    ...(options.headers ?? {}),
  };

  if (method !== "GET" && !headers["Content-Type"]) {
    headers["Content-Type"] = "text/plain";
  }

  const response = await fetch(buildUrl(API_BASE_URL, path), {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

function requestCatalyst(path, options = {}) {
  if (!CATALYST_URL) {
    throw new Error("VITE_CATALYST_URL is not configured");
  }

  return fetch(buildUrl(CATALYST_URL, path), options);
}

export { API_BASE_URL, CATALYST_URL, buildUrl, request, requestCatalyst };
