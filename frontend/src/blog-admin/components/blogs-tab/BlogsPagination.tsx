import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogsPaginationProps } from "./types";

export const BlogsPagination: React.FC<BlogsPaginationProps> = ({
  showingCount,
  totalCount,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (showingCount === 0) return null;

  const safeTotal = typeof totalCount === "number" && !isNaN(totalCount) ? totalCount : showingCount;
  const safeTotalPages = Math.max(1, totalPages || 1);

  return (
    <div className="bg-slate-50/40 px-6 py-3.5 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium select-none">
      <div>
        Showing <strong className="text-slate-900 font-semibold">{showingCount}</strong> of{" "}
        <strong className="text-slate-900 font-semibold">{safeTotal}</strong> posts
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-slate-700 hover:text-slate-950 disabled:opacity-30 disabled:cursor-not-allowed border border-white/60 shadow-2xs transition-all cursor-pointer"
          title="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <span className="px-2.5 py-1 rounded-md bg-white/60 border border-white/60 font-semibold font-mono text-slate-800 text-xs">
          Page {currentPage} of {safeTotalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(safeTotalPages, currentPage + 1))}
          disabled={currentPage >= safeTotalPages}
          className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-slate-700 hover:text-slate-950 disabled:opacity-30 disabled:cursor-not-allowed border border-white/60 shadow-2xs transition-all cursor-pointer"
          title="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
