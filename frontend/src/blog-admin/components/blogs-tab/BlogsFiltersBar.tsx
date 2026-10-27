import React from "react";
import { Search, X, Tag, Globe, ChevronDown, RotateCcw } from "lucide-react";
import type { BlogsFiltersBarProps } from "./types";

export const BlogsFiltersBar: React.FC<BlogsFiltersBarProps> = ({
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  countryFilter,
  setCountryFilter,
  allCategories,
  allCountries,
  hasActiveFilters,
  onClearFilters,
}) => {
  return (
    <div className="px-6 py-3 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/50">
      {/* Left: Search Input */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search by title or excerpt..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-8 py-2 bg-white/80 hover:bg-white focus:bg-white text-xs font-medium text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 shadow-2xs outline-none transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-900/10 hover:bg-slate-900/20 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Clear search"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        )}
      </div>

      {/* Right: Dropdowns & Reset */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Category Dropdown */}
        <div className="relative min-w-[130px] sm:min-w-[145px]">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full appearance-none pl-8 pr-7 py-2 bg-white/80 hover:bg-white focus:bg-white text-xs font-semibold text-slate-700 rounded-xl border border-slate-200/80 focus:border-blue-500 shadow-2xs outline-none transition-all cursor-pointer truncate"
            title="Filter by category"
          >
            <option value="All">All Categories</option>
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Territory Dropdown */}
        <div className="relative min-w-[130px] sm:min-w-[145px]">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="w-full appearance-none pl-8 pr-7 py-2 bg-white/80 hover:bg-white focus:bg-white text-xs font-semibold text-slate-700 rounded-xl border border-slate-200/80 focus:border-blue-500 shadow-2xs outline-none transition-all cursor-pointer truncate"
            title="Filter by reader territory"
          >
            <option value="All">All Territories</option>
            {allCountries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.country} ({c.code})
              </option>
            ))}
          </select>
          <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition-all cursor-pointer shrink-0 shadow-2xs"
            title="Reset all search and filter fields"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
};
