import React, { useState, useEffect } from "react";
import ContextMenu from "./ContextMenu";
import { formatSize, formatDate } from "../utils/format";

export default function FileList({
  items,
  onFolderClick,
  onFileClick,
  view,
  sortBy,
  sortDirection,
}) {
  const [contextMenu, setContextMenu] = useState(null);

  const folders = items.filter((i) => i.isFolder);
  const files = items.filter((i) => !i.isFolder);

  const compareItems = (a, b) => {
    let result = 0;

    if (sortBy === "name") result = a.name.localeCompare(b.name);
    if (sortBy === "modified")
      result = new Date(a.modified) - new Date(b.modified);

    return sortDirection === "asc" ? result : -result;
  };

  folders.sort(compareItems);
  files.sort(compareItems);

  const handleRightClick = (e, item) => {
    e.preventDefault();
    setContextMenu({ x: e.pageX, y: e.pageY, item });
  };

  useEffect(() => {
    const handler = () => setContextMenu(null);
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  const handleDownload = (item) => {
    window.open(
      `http://localhost:5000/api/download?path=${encodeURIComponent(
        item.path
      )}`,
      "_blank"
    );
  };

  return (
    <div className="file-list-wrapper">
      {folders.length > 0 && <div className="section-title">Folders</div>}
      <div className={`file-list ${view}`}>
        {folders.map((item) => (
          <div
            key={item.path}
            className="file-item"
            onClick={() => onFolderClick(item)}
            onContextMenu={(e) => handleRightClick(e, item)}
          >
            <span className="icon">📁</span>
            <span className="name">{item.name}</span>
            <span className="meta">{formatDate(item.modified)}</span>
          </div>
        ))}
      </div>

      {files.length > 0 && <div className="section-title">Files</div>}
      <div className={`file-list ${view}`}>
        {files.map((item) => (
          <div
            key={item.path}
            className="file-item"
            onClick={() => onFileClick(item.path)}
            onContextMenu={(e) => handleRightClick(e, item)}
          >
            <span className="icon">📄</span>
            <span className="name">{item.name}</span>
            <span className="meta">
              {formatSize(item.size)}
              <br />
              {formatDate(item.modified)}
            </span>
          </div>
        ))}
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onDownload={() => handleDownload(contextMenu.item)}
          onDetails={() => alert(JSON.stringify(contextMenu.item, null, 2))}
        />
      )}
    </div>
  );
}
