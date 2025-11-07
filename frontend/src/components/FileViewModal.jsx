import React from "react";

export default function FileViewModal({ content, onClose }) {
  if (!content) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          × Close
        </button>

        <pre>{String(content)}</pre>
      </div>
    </div>
  );
}
