const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const archiver = require("archiver");

const app = express();
app.use(cors());
const PORT = 5000;

const DATA_DIR = path.join(__dirname, "data");

// Create fake filesystem again
function createFakeFileSystem() {
  const now = Date.now();

  const ensureDir = (d) => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); };
  const writeFileWithSize = (filePath, baseText, repeat = 1) => {
    const content = Array(repeat).fill(baseText).join("\n");
    fs.writeFileSync(filePath, content);
    const mtime = new Date(now - Math.random() * 5 * 86400000);
    fs.utimesSync(filePath, mtime, mtime);
  };

  ensureDir(DATA_DIR);

  writeFileWithSize(path.join(DATA_DIR, "readme.txt"), "welcome");
  writeFileWithSize(path.join(DATA_DIR, "changelog.md"), "log change");

  const baseDir = path.join(DATA_DIR, "test_pipeline_results");
  ensureDir(baseDir);

  ["job_12345", "job_12346"].forEach(job => {
    const jobDir = path.join(baseDir, job);
    ensureDir(jobDir);
    writeFileWithSize(path.join(jobDir, "integration.log"), "integration");
    writeFileWithSize(path.join(jobDir, "unit.log"), "unit");
  });
}
createFakeFileSystem();

// List
app.get("/api/list", (req, res) => {
  const dirPath = req.query.path || "/data";
  const absPath = path.join(__dirname, dirPath.replace(/^\/data/, "data"));

  if (!fs.existsSync(absPath)) return res.status(404).json({ error: "Not found" });

  const items = fs.readdirSync(absPath).map(name => {
    const itemPath = path.join(absPath, name);
    const stats = fs.statSync(itemPath);

    return {
      name,
      path: itemPath,
      isFolder: stats.isDirectory(),
      size: stats.isFile() ? stats.size : 0,
      modified: stats.mtime.toISOString()
    };
  });

  res.json(items);
});

// File content
app.get("/api/file", (req, res) => {
  const filePath = path.join(__dirname, req.query.path.replace(/^\/data/, "data"));
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory())
    return res.status(404).json({ error: "File not found" });
  res.sendFile(filePath);
});

// Download
app.get("/api/download", (req, res) => {
  const itemPath = path.join(__dirname, req.query.path.replace(/^\/data/, "data"));

  if (!fs.existsSync(itemPath)) return res.status(404).json({ error: "Not found" });

  const name = path.basename(itemPath);

  if (fs.statSync(itemPath).isFile()) {
    res.download(itemPath, name);
  } else {
    res.setHeader("Content-Disposition", `attachment; filename=${name}.zip`);
    const archive = archiver("zip");
    archive.pipe(res);
    archive.directory(itemPath, false);
    archive.finalize();
  }
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
