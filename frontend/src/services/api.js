import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// Helper to normalize path to use forward slashes
const normalizePath = (path) => path.replace(/\\/g, "/");

export const listFiles = (path = "") =>
  axios
    .get(`${API_BASE}/list?path=${encodeURIComponent(normalizePath(path))}`)
    .then((res) => res.data);

export const getFileContent = (path) =>
  axios
    .get(`${API_BASE}/file?path=${encodeURIComponent(normalizePath(path))}`)
    .then((res) => res.data);

export const download = (path) => {
  // Only keep the /data/... part for backend
  let normalizedPath = path;
  const idx = path.indexOf("test_pipeline_results");
  if (idx !== -1) {
    normalizedPath = "/data/" + path.slice(idx).replace(/\\/g, "/");
  }

  window.open(`${API_BASE}/download?path=${encodeURIComponent(normalizedPath)}`, "_blank");
};

