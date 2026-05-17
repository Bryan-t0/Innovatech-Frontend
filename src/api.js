const API_BASE_URL = "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getDashboard: () => request("/dashboard"),
  getProjects: () => request("/projects"),
  createProject: (project) =>
    request("/projects", { method: "POST", body: JSON.stringify(project) }),
  updateProject: (id, project) =>
    request(`/projects/${id}`, { method: "PUT", body: JSON.stringify(project) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: "DELETE" }),
  getResources: () => request("/resources"),
  createResource: (resource) =>
    request("/resources", { method: "POST", body: JSON.stringify(resource) }),
  updateResource: (id, resource) =>
    request(`/resources/${id}`, { method: "PUT", body: JSON.stringify(resource) }),
  deleteResource: (id) => request(`/resources/${id}`, { method: "DELETE" }),
  getAnalytics: () => request("/analytics"),
  createMetric: (metric) =>
    request("/analytics", { method: "POST", body: JSON.stringify(metric) }),
  updateMetric: (id, metric) =>
    request(`/analytics/${id}`, { method: "PUT", body: JSON.stringify(metric) }),
  deleteMetric: (id) => request(`/analytics/${id}`, { method: "DELETE" }),
};
