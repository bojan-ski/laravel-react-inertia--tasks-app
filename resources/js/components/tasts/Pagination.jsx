import React from "react";
import { Link } from "@inertiajs/react";

function Pagination({ links }) {
  return (
    <div className="pagination-options text-center">
      {links.map((link) =>
        link.url ? (
          <Link
            key={link.label}
            href={link.url}
            dangerouslySetInnerHTML={{
              __html: link?.label,
            }}
            className={`p-1 mx-1 ${link.active ? "text-gray-800 font-bold" : ""}`}
          />
        ) : (
          <span
            key={link.label}
            dangerouslySetInnerHTML={{
              __html: link?.label,
            }}
            className="p-1 mx-1 text-slate-300"
          ></span>
        )
      )}
    </div>
  );
}

export default Pagination;
