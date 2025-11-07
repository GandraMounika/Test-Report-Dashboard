import React from "react";

export default function ContextMenu({ x, y, onDownload, onDetails }) {
  return (
    <div className="context-menu" style={{ top: y, left: x }}>
      <ul>
        <li onClick={onDetails}>📄 View Details</li>
        <li onClick={onDownload}>⬇️ Download</li>
      </ul>
    </div>
  );
}
