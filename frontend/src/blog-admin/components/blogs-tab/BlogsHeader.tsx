import React, { useState } from "react";
import { Plus, Download, Loader2, FileText } from "lucide-react";
import { blogFetch } from "../../blogApiClient";
import type { BlogsHeaderProps } from "./types";

export const BlogsHeader: React.FC<BlogsHeaderProps> = ({
  onNew,
  searchQuery,
  statusFilter,
  categoryFilter,
  countryFilter,
}) => {
  const [isDownloadingCSV, setIsDownloadingCSV] = useState(false);

  const handleDownloadCSV = async () => {
    setIsDownloadingCSV(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("search", searchQuery);
      if (statusFilter && statusFilter !== "All") params.append("status", statusFilter);
      if (categoryFilter && categoryFilter !== "All") params.append("category", categoryFilter);
      if (countryFilter && countryFilter !== "All") params.append("country", countryFilter);

      const response = await blogFetch(`/api/blog/export-csv?${params.toString()}`);
      if (!response.ok) throw new Error("Blog export failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `blogs_export_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("CSV download failed:", err);
    } finally {
      setIsDownloadingCSV(false);
    }
  };

  return (
    <div className="px-6 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Title & Description with icon badge */}
      <div className="flex items-center gap-3.5 shrink-0">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0 border border-blue-500/15 shadow-2xs">
          <FileText className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Blog Posts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your articles, adjust publication schedules, and organize content
          </p>
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap sm:flex-nowrap shrink-0">
        {/* Export CSV: Minimal Frosted Glass Capsule */}
        <button
          type="button"
          onClick={handleDownloadCSV}
          disabled={isDownloadingCSV}
          className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-xl bg-white/70 hover:bg-white text-slate-700 hover:text-slate-950 font-semibold text-xs sm:text-sm backdrop-blur-md border border-slate-200/80 shadow-2xs transition-all duration-150 cursor-pointer shrink-0 disabled:opacity-50"
          title="Export blogs as CSV"
        >
          {isDownloadingCSV ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-600" />
          ) : (
            <Download className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span>{isDownloadingCSV ? "Exporting..." : "Download CSV"}</span>
        </button>

        {/* Primary Action Button: Modern Solid Royal Blue */}
        <button
          type="button"
          onClick={onNew}
          className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs hover:shadow transition-all duration-150 cursor-pointer shrink-0 border-0"
          title="Create a new blog post"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span>New Blog Post</span>
        </button>
      </div>
    </div>
  );
};
