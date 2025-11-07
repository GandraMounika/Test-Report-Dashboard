import React from "react";

export default function PathBreadcrumb({ path, onNavigate }) {
  const parts = path.split("/").filter((part) => part.trim() !== "");

  return (
    <div className="breadcrumb">
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          <span
            className="breadcrumb-part"
            onClick={() =>
              onNavigate("/" + parts.slice(0, index + 1).join("/"))
            }
          >
            {part}
          </span>
          {index < parts.length - 1 && (
            <span className="breadcrumb-separator"> &gt; </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
