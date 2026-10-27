import React from "react";
import type { BlogsStatusTabsProps, StatusTabItem } from "./types";

export const BlogsStatusTabs: React.FC<BlogsStatusTabsProps> = ({
  statusFilter,
  setStatusFilter,
  stats,
}) => {
  const statusTabs: StatusTabItem[] = [
    { id: "All", label: "All Posts", count: stats?.total },
    { id: "published", label: "Published", count: stats?.published },
    { id: "scheduled", label: "Scheduled", count: stats?.scheduled },
    { id: "draft", label: "Drafts", count: stats?.draft },
    { id: "trash", label: "Trash", count: stats?.trashed },
  ];

  return (
    <div className="px-6 flex items-center gap-1 overflow-x-auto border-b border-slate-200/60 scrollbar-none select-none">
      {statusTabs.map((t) => {
        const isActive = statusFilter === t.id;
        const isTrash = t.id === "trash";
   
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setStatusFilter(t.id)}
            className={`group relative py-2.5 px-3.5 text-xs font-semibold transition-all duration-150 flex items-center gap-2 cursor-pointer whitespace-nowrap border-b-2 -mb-px ${
              isActive
                ? isTrash
                  ? "border-rose-600 text-rose-700 font-bold"
                  : "border-blue-600 text-blue-600 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
            }`}
          >
            <span className="tracking-tight">{t.label}</span>

            {t.count != null && (
              <span
                className={`inline-flex items-center justify-center min-w-[18px] h-4.5 px-1.5 rounded-full text-[10px] font-mono font-bold transition-all ${
                  isActive
                    ? isTrash
                      ? "bg-rose-500/15 text-rose-700"
                      : "bg-blue-500/15 text-blue-700"
                    : "bg-slate-900/5 text-slate-500 group-hover:bg-slate-900/10 group-hover:text-slate-700"
                }`}
              >
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
