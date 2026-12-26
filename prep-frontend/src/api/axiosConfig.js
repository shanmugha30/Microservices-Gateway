import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const AUTH_STATE_CHANGED_EVENT = "prepwise:auth-state-changed";

const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);
let csrfInitialization;
let refreshRequest;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  withXSRFToken: config => unsafeMethods.has((config.method || "GET").toUpperCase()),
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

function hasCsrfCookie() {
  return typeof document !== "undefined" &&
    document.cookie.split(";").some(cookie => cookie.trim().startsWith("XSRF-TOKEN="));
}

function ensureCsrfToken() {
  if (hasCsrfCookie()) return Promise.resolve();

  if (!csrfInitialization) {
    csrfInitialization = api.get("/auth/csrf", { skipAuthRefresh: true })
      .then(() => {
        if (!hasCsrfCookie()) {
          throw new Error("The CSRF endpoint did not set the XSRF-TOKEN cookie.");
        }
      })
      .finally(() => {
        csrfInitialization = null;
      });
  }

  return csrfInitialization;
}

function notifyAuthenticationExpired() {
  if (typeof localStorage !== "undefined") localStorage.removeItem("token");
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
  }
}

api.interceptors.request.use(async config => {
  const method = (config.method || "GET").toUpperCase();
  if (unsafeMethods.has(method)) await ensureCsrfToken();
  return config;
});

api.interceptors.response.use(
  response => response,
  async error => {
    const config = error.config;
    const requestUrl = (config?.url || "").split("?")[0].replace(/\/+$/, "");
    const isRefreshRequest = requestUrl.endsWith("/auth/refresh");

    if (
      error.response?.status === 401 &&
      config?._retry &&
      !config.skipAuthRefresh &&
      !isRefreshRequest
    ) {
      notifyAuthenticationExpired();
    }

    if (
      error.response?.status !== 401 ||
      !config ||
      config._retry ||
      config.skipAuthRefresh ||
      isRefreshRequest
    ) {
      return Promise.reject(error);
    }

    config._retry = true;
    if (!refreshRequest) {
      refreshRequest = api.post("/auth/refresh", null, { skipAuthRefresh: true })
        .catch(refreshError => {
          notifyAuthenticationExpired();
          throw refreshError;
        })
        .finally(() => {
          refreshRequest = null;
        });
    }

    try {
      await refreshRequest;
      return api(config);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);

export default api;
