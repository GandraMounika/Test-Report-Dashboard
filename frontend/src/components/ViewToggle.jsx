import React from "react";

const ViewToggle = ({ view, setView }) => (
  <button
    className="toggle-btn"
    onClick={() => setView(view === "list" ? "grid" : "list")}
  >
    {view === "list" ? "🔳" : "📃"}
  </button>
);

export default ViewToggle;
