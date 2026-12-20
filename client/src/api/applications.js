// API client for the job applications endpoints.
// VITE_API_URL should point at the API root, e.g. http://localhost:5000/api
const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const RESOURCE = `${BASE_URL}/applications`;

async function parseBody(res) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function request(url, { body, headers, ...options } = {}) {
  const init = { ...options, headers: { ...headers } };

  if (body !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }

  const res = await fetch(url, init);
  const data = await parseBody(res);

  if (!res.ok) {
    const error = new Error(
      (data && data.message) || res.statusText || "Request failed"
    );
    error.status = res.status;
    if (data && data.errors) {
      error.errors = data.errors;
    }
    throw error;
  }

  return data;
}

export function getApplications({ status, search } = {}) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (search) params.set("search", search);

  const query = params.toString();
  return request(query ? `${RESOURCE}?${query}` : RESOURCE);
}

export function getStats() {
  return request(`${RESOURCE}/stats`);
}

export function createApplication(data) {
  return request(RESOURCE, { method: "POST", body: data });
}

export function updateApplication(id, data) {
  return request(`${RESOURCE}/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: data,
  });
}

export function deleteApplication(id) {
  return request(`${RESOURCE}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
