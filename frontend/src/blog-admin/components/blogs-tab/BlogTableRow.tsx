import React from "react";
import {
  CheckSquare,
  Square,
  Sparkles,
  Pin,
  Clock,
  CalendarDays,
  Eye,
  BarChart3,
  Pencil,
  Trash2,
  RotateCcw,
  Image as ImageIcon,
} from "lucide-react";
import { formatNumber } from "../../countryUtils";
import type { BlogTableRowProps } from "./types";

export const BlogTableRow: React.FC<BlogTableRowProps> = ({
  blog,
  isSelected,
  isTrashView,
  onToggleSelect,
  onEdit,
  onDelete,
  onPermanentDelete,
  onRestore,
  onStatusChange,
  onAdjustSchedule,
  onTogglePin,
  onViewAnalytics,
}) => {
  const countrySum = (blog.countries || []).reduce(
    (sum: number, c) => sum + (c.count || 0),
    0
  );
  const totalViews = Math.max(blog.viewCount ?? 0, countrySum);

  return (
    <tr
      className={`hover:bg-white/50 transition-colors group ${
        isSelected ? "bg-blue-500/8" : ""
      } ${blog.isPinned ? "bg-amber-500/6" : ""}`}
    >
      {/* Checkbox */}
      <td className="py-3 px-4 text-center align-middle">
        <button
          type="button"
          onClick={() => onToggleSelect(blog._id)}
          className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
        >
          {isSelected ? (
            <CheckSquare className="w-4 h-4 text-blue-600" />
          ) : (
            <Square className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
          )}
        </button>
      </td>

      {/* Photo / Thumbnail */}
      <td className="py-3 px-2 text-center align-middle w-16">
        {blog.featureImage ? (
          <img
            src={blog.featureImage}
            alt={blog.title}
            className="w-10 h-10 rounded-lg object-cover bg-white/50 border border-slate-200/60 shadow-2xs mx-auto group-hover:scale-105 transition-transform duration-150 cursor-pointer"
            onClick={() => onEdit(blog)}
            title="Click to edit post"
          />
        ) : (
          <div
            onClick={() => onEdit(blog)}
            className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center mx-auto border border-blue-500/15 shadow-2xs cursor-pointer hover:bg-blue-500/20 transition-colors"
            title="No photo set - click to edit"
          >
            <ImageIcon className="w-4 h-4 stroke-[1.5]" />
          </div>
        )}
      </td>

      {/* Title & Info */}
      <td className="py-3 px-4 align-middle min-w-[280px]">
        <div className="flex items-start gap-2">
          {/* Pin Toggle Button */}
          {!isTrashView && onTogglePin && (
            <button
              type="button"
              onClick={() => onTogglePin(blog._id)}
              className={`p-1 rounded-md transition-colors cursor-pointer shrink-0 mt-0.5 ${
                blog.isPinned
                  ? "text-amber-500 hover:text-amber-600 bg-amber-500/15"
                  : "text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100"
              }`}
              title={blog.isPinned ? "Unpin post" : "Pin post to top"}
            >
              <Pin
                className={`w-3.5 h-3.5 ${
                  blog.isPinned ? "fill-amber-500" : ""
                }`}
              />
            </button>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              {blog.isPinned && (
                <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-800 border border-amber-500/20">
                  <Sparkles className="w-2.5 h-2.5 text-amber-600" />
                  Featured
                </span>
              )}
              <p
                onClick={() => onEdit(blog)}
                className="font-semibold text-slate-900 hover:text-blue-600 cursor-pointer transition-colors text-xs sm:text-sm line-clamp-1"
                title={blog.title}
              >
                {blog.title}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
              <span className="font-mono truncate max-w-[200px]">
                {blog.slug ? `/blog/${blog.slug}` : "No slug"}
              </span>
              {blog.category && blog.category.length > 0 && (
                <>
                  <span>•</span>
                  <span className="text-slate-600 font-medium px-1.5 py-0.2 rounded bg-slate-100 text-[10px]">
                    {blog.category[0]}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </td>

      {/* Date / Time */}
      <td className="py-3 px-4 hidden sm:table-cell align-middle">
        {blog.status === "scheduled" ? (
          <button
            type="button"
            onClick={() => onAdjustSchedule?.(blog)}
            className="flex flex-col text-left group/sched p-1 -m-1 rounded-lg hover:bg-white/60 transition-colors cursor-pointer border-0"
            title="Click to adjust scheduled date & time"
          >
            <span className="flex items-center gap-1 text-xs text-cyan-800 font-semibold group-hover/sched:text-cyan-950">
              <Clock className="w-3 h-3 text-cyan-600 shrink-0" />
              {blog.scheduledAt
                ? new Date(blog.scheduledAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Set Date"}
              <span className="text-[9px] uppercase tracking-wider bg-cyan-500/15 text-cyan-800 px-1 py-0.2 rounded font-bold">
                Adjust
              </span>
            </span>
            <span className="text-[10px] text-cyan-700/80 font-medium pl-4">
              {blog.scheduledAt
                ? new Date(blog.scheduledAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                : "Set Time"}
            </span>
          </button>
        ) : (
          <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
            {blog.date
              ? new Date(blog.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "—"}
          </span>
        )}
      </td>

      {/* Views */}
      <td className="py-3 px-4 text-center align-middle">
        <div
          className="inline-flex items-center gap-1.5 py-0.5 px-2.5 rounded-md bg-white/70 text-slate-800 font-mono font-semibold text-xs border border-slate-200/60 shadow-2xs select-none"
          title={`${formatNumber(totalViews)} total views`}
        >
          <Eye className="w-3 h-3 text-blue-600 shrink-0" />
          <span>{formatNumber(totalViews)}</span>
        </div>
      </td>

      {/* Status Dropdown */}
      <td className="py-3 px-4 align-middle">
        {!isTrashView ? (
          <select
            value={blog.status}
            onChange={(e) => onStatusChange(blog._id, e.target.value)}
            className={`appearance-none px-3 py-1 rounded-full text-[11px] font-semibold outline-none cursor-pointer uppercase transition-all border shadow-2xs ${
              blog.status === "published"
                ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 hover:bg-emerald-500/20"
                : blog.status === "scheduled"
                ? "bg-cyan-500/10 text-cyan-700 border-cyan-500/20 hover:bg-cyan-500/20"
                : "bg-amber-500/10 text-amber-700 border-amber-500/20 hover:bg-amber-500/20"
            }`}
            title="Change publication status"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase bg-rose-500/10 text-rose-700 border border-rose-500/20">
            <Trash2 className="w-3 h-3 text-rose-600" />
            Trashed
          </span>
        )}
      </td>

      {/* Actions */}
      <td className="py-3 px-4 text-right align-middle">
        <div className="flex items-center justify-end gap-1">
          {!isTrashView ? (
            <>
              {/* Analytics */}
              {onViewAnalytics && (
                <button
                  type="button"
                  onClick={() => onViewAnalytics(blog)}
                  title="View Analytics"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white transition-all cursor-pointer"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Edit */}
              <button
                type="button"
                onClick={() => onEdit(blog)}
                title="Edit post"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white transition-all cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>

              {/* Move to trash */}
              <button
                type="button"
                onClick={() => onDelete(blog._id)}
                title="Move to trash"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              {/* Restore from trash */}
              {onRestore && (
                <button
                  type="button"
                  onClick={() => onRestore(blog._id)}
                  title="Restore to original status"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 font-semibold text-[11px] border border-emerald-500/20 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restore</span>
                </button>
              )}

              {/* Permanently delete */}
              {onPermanentDelete && (
                <button
                  type="button"
                  onClick={() => onPermanentDelete(blog._id)}
                  title="Delete forever from database"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 font-semibold text-[11px] border border-rose-500/20 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Purge</span>
                </button>
              )}
            </>
          )}
        </div>
      </td>
    </tr>
  );
};
