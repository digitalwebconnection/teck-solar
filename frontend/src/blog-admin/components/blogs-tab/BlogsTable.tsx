import React from "react";
import {
  CheckSquare,
  Square,
  MinusSquare,
  ChevronUp,
  ChevronDown,
  Trash2,
  FileText,
} from "lucide-react";
import { BlogTableRow } from "./BlogTableRow";
import type { BlogsTableProps } from "./types";

export const BlogsTable: React.FC<BlogsTableProps> = ({
  loading,
  blogs,
  selectedIds,
  isTrashView,
  sortBy,
  sortOrder,
  onToggleSort,
  onToggleSelectAll,
  onToggleSelectRow,
  onEdit,
  onDelete,
  onPermanentDelete,
  onRestore,
  onStatusChange,
  onAdjustSchedule,
  onTogglePin,
  onViewAnalytics,
}) => {
  const isAllSelected = blogs.length > 0 && selectedIds.length === blogs.length;
  const isPartiallySelected = selectedIds.length > 0 && selectedIds.length < blogs.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-7 h-7 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500 text-center">
        {isTrashView ? (
          <>
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-2.5 border border-rose-500/15 shadow-2xs">
              <Trash2 className="w-6 h-6 text-rose-600" />
            </div>
            <p className="font-semibold text-sm text-slate-900">Trash is Empty</p>
            <p className="text-xs text-slate-400 mt-0.5">No deleted blog posts in the trash bin.</p>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-2.5 border border-blue-500/15 shadow-2xs">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <p className="font-semibold text-sm text-slate-900">No blog posts found</p>
            <p className="text-xs text-slate-400 mt-0.5">Create your first post using the button above.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-slate-50/70 border-b border-slate-200/60 text-[11px] font-semibold text-slate-500 uppercase tracking-wider select-none">
            {/* Select All Checkbox */}
            <th className="py-3 px-4 w-12 text-center align-middle">
              <button
                type="button"
                onClick={onToggleSelectAll}
                className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
                title={isAllSelected ? "Deselect all" : "Select all"}
              >
                {isAllSelected ? (
                  <CheckSquare className="w-4 h-4 text-blue-600" />
                ) : isPartiallySelected ? (
                  <MinusSquare className="w-4 h-4 text-blue-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-300" />
                )}
              </button>
            </th>

            {/* Photo Column */}
            <th className="w-16 py-3 px-2 text-center align-middle">
              Photo
            </th>

            {/* Title & Info */}
            <th className="py-3 px-4 min-w-[280px] align-middle">
              Article Details
            </th>

            {/* Date Column */}
            <th className="py-3 px-4 hidden sm:table-cell w-36 align-middle">
              <button
                type="button"
                onClick={() => onToggleSort("date")}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer select-none group"
                title="Sort by date"
              >
                <span className={sortBy === "date" ? "text-blue-600 font-bold" : ""}>
                  Date
                </span>
                <span className="inline-flex flex-col -space-y-1">
                  <ChevronUp
                    className={`w-2.5 h-2.5 ${
                      sortBy === "date" && sortOrder === "asc"
                        ? "text-blue-600 stroke-[2.5]"
                        : "text-slate-400"
                    }`}
                  />
                  <ChevronDown
                    className={`w-2.5 h-2.5 ${
                      sortBy === "date" && sortOrder === "desc"
                        ? "text-blue-600 stroke-[2.5]"
                        : "text-slate-400"
                    }`}
                  />
                </span>
              </button>
            </th>

            {/* Views Column */}
            <th className="py-3 px-4 text-center w-28 align-middle">
              <button
                type="button"
                onClick={() => onToggleSort("views")}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer select-none group mx-auto"
                title="Sort by views"
              >
                <span className={sortBy === "views" ? "text-blue-600 font-bold" : ""}>
                  Views
                </span>
                <span className="inline-flex flex-col -space-y-1">
                  <ChevronUp
                    className={`w-2.5 h-2.5 ${
                      sortBy === "views" && sortOrder === "asc"
                        ? "text-blue-600 stroke-[2.5]"
                        : "text-slate-400"
                    }`}
                  />
                  <ChevronDown
                    className={`w-2.5 h-2.5 ${
                      sortBy === "views" && sortOrder === "desc"
                        ? "text-blue-600 stroke-[2.5]"
                        : "text-slate-400"
                    }`}
                  />
                </span>
              </button>
            </th>

            {/* Status Header */}
            <th className="py-3 px-4 w-32 align-middle">
              Status
            </th>

            {/* Actions Header */}
            <th className="py-3 px-4 text-right w-28 align-middle">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100/70">
          {blogs.map((blog) => (
            <BlogTableRow
              key={blog._id}
              blog={blog}
              isSelected={selectedIds.includes(blog._id)}
              isTrashView={isTrashView}
              onToggleSelect={onToggleSelectRow}
              onEdit={onEdit}
              onDelete={onDelete}
              onPermanentDelete={onPermanentDelete}
              onRestore={onRestore}
              onStatusChange={onStatusChange}
              onAdjustSchedule={onAdjustSchedule}
              onTogglePin={onTogglePin}
              onViewAnalytics={onViewAnalytics}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
