import { request } from "./api";

function fetchDashboardAnalytics() {
  return request("/analytics/dashboard");
}

function fetchCrimeTrends(params = {}) {
  const searchParams = new URLSearchParams(params);
  const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
  return request(`/analytics/trends${query}`);
}

function fetchForecastSignals(params = {}) {
  const searchParams = new URLSearchParams(params);
  const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
  return request(`/analytics/forecast${query}`);
}

export { fetchDashboardAnalytics, fetchCrimeTrends, fetchForecastSignals };
