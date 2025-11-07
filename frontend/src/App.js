import React, { useState, useEffect } from "react";
import { listFiles, getFileContent } from "./services/api";
import FileList from "./components/FileList";
import FileViewModal from "./components/FileViewModal";
import PathBreadcrumb from "./components/PathBreadcrumb";
import ViewToggle from "./components/ViewToggle";
import "./App.css";

function App() {
  const [currentPath, setCurrentPath] = useState("/data");
  const [items, setItems] = useState([]);
  const [fileContent, setFileContent] = useState("");
  const [view, setView] = useState("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  // Sorting state
  const [sortBy, setSortBy] = useState("modified");
  const [sortDirection, setSortDirection] = useState("desc");

  const setSort = (key) => {
    if (sortBy === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setSortDirection("asc");
    }
  };

  const fetchItems = async (path) => {
    const data = await listFiles(path);
    const normalized = data.map(item => ({
  ...item,
  originalPath: item.path, // stable
  path: path + "/" + item.name
}));

    setItems(normalized);
    setCurrentPath(path);
  };

  useEffect(() => {
    fetchItems(currentPath);
  }, [currentPath]);

  const fetchAllItemsRecursive = async (path) => {
    const data = await listFiles(path);
    let allItems = [];

    for (const item of data) {
      const itemPath = path + "/" + item.name;
      allItems.push({ ...item, path: itemPath });

      if (item.isFolder) {
        const children = await fetchAllItemsRecursive(itemPath);
        allItems = allItems.concat(children);
      }
    }

    return allItems;
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query) {
      setSearchResults(null);
      return;
    }

    const allItems = await fetchAllItemsRecursive(currentPath);

    const filtered = allItems.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

    setSearchResults(filtered);
  };

  const handleFolderClick = (folder) => {
    fetchItems(folder.path.replace(/\\/g, "/"));
    setSearchResults(null);
    setSearchQuery("");
  };

  const handleFileClick = async (filePath) => {
    const content = await getFileContent(filePath);
    setFileContent(content);
  };

  const handleCloseModal = () => setFileContent("");

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-top">
          <h1 className="project-title">Test Report Dashboard</h1>
        </div>

        <div className="header-row">
          <div className="breadcrumb-container">
            <PathBreadcrumb path={currentPath} onNavigate={fetchItems} />
          </div>

          <div className="right-controls">
            <div className="global-sort">
              <span onClick={() => setSort("name")}>
                Name {sortBy === "name" && (sortDirection === "asc" ? "▲" : "▼")}
              </span>
              <span onClick={() => setSort("modified")}>
                Date {sortBy === "modified" && (sortDirection === "asc" ? "▲" : "▼")}
              </span>
            </div>

            <ViewToggle view={view} setView={setView} />
          </div>
        </div>
      </header>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search files and folders..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      <FileList
        items={searchResults ?? items}
        onFolderClick={handleFolderClick}
        onFileClick={handleFileClick}
        view={view}
        sortBy={sortBy}
        sortDirection={sortDirection}
      />

      {searchResults && searchResults.length === 0 && (
        <div className="no-results">No results found</div>
      )}

      <FileViewModal content={fileContent} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
