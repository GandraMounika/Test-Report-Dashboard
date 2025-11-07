export function formatSize(bytes) {
  if (!bytes || isNaN(bytes)) return "—";
  const units = ["B", "KB", "MB"];
  let i = 0;
  while (bytes > 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return bytes.toFixed(1) + " " + units[i];
}

export function formatDate(str) {
  if (!str) return "—";
  const d = new Date(str);
  if (isNaN(d)) return "—";
  return d.toLocaleString();
}
