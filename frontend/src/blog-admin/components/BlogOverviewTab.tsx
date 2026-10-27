import React, { useState, useMemo } from 'react';
import {
  FileText,
  Globe,
  Pencil,
  ArrowRight,
  BarChart3,
  Eye,
  UserCheck,
  MapPin,
  ExternalLink,
  Award,
  Zap,
  Activity,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import type { Blog, BlogStats, ActivityItem } from '../types';
import { getCountryFlag, getCountryFlagUrl, formatNumber, getCountryName } from '../countryUtils';
import { WorldMapViewer } from './WorldMapViewer';

/**
 * High-res, cross-platform Flag Badge component.
 * Displays crisp national flags on all platforms with zero layout shift
 * and graceful fallback to Unicode flag emojis.
 */
export const FlagBadge: React.FC<{
  code?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ code, size = 'md', className = '' }) => {
  const [hasError, setHasError] = useState(false);
  const flagUrl = getCountryFlagUrl(code);

  if (!code || code === 'XX' || hasError || !flagUrl) {
    return (
      <span
        className={`inline-flex items-center justify-center ${
          size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-xs' : 'text-sm'
        } ${className}`}
      >
        {getCountryFlag(code)}
      </span>
    );
  }

  const dimensions =
    size === 'lg'
      ? 'w-7 h-5 rounded-[3px]'
      : size === 'sm'
        ? 'w-4 h-3 rounded-[2px]'
        : 'w-5 h-3.5 rounded-[2px]';

  return (
    <img
      src={flagUrl}
      srcSet={`https://flagcdn.com/w80/${code.toLowerCase()}.png 2x`}
      alt={code.toUpperCase()}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`inline-block object-cover border border-slate-200/90 shadow-2xs shrink-0 ${dimensions} ${className}`}
    />
  );
};

/**
 * Generate smooth cubic Bézier SVG curve path from points
 */
function getSvgCurvedPath(points: { x: number; y: number }[], closed = false, baseY = 160): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(
      1
    )}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  if (closed) {
    const last = points[points.length - 1];
    const first = points[0];
    d += ` L ${last.x.toFixed(1)} ${baseY} L ${first.x.toFixed(1)} ${baseY} Z`;
  }
  return d;
}

interface BlogOverviewTabProps {
  stats: BlogStats | null;
  activity?: ActivityItem[];
  recentUpdated?: Blog[];
  recentPublished?: Blog[];
  topViewed?: Blog[];
  onNewBlog: () => void;
  onNavigateToBlogs: (statusFilter?: string) => void;
  onEditBlog: (blog: Blog) => void;
  onViewAnalytics?: (blog: Blog) => void;
}

export const BlogOverviewTab: React.FC<BlogOverviewTabProps> = ({
  stats,
  activity = [],
  topViewed = [],
  onNewBlog,
  onNavigateToBlogs,
  onEditBlog,
  onViewAnalytics,
}) => {
  // Chart time-range filter: '7' | '14' | '30'
  const [timeRange, setTimeRange] = useState<'7' | '14' | '30'>('30');
  // Interactive hover index on area chart
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);
  // Interactive hover country code on World Map and Territory list
  const [hoveredCountryCode, setHoveredCountryCode] = useState<string | null>(null);

  // ── Audience & Country Analytics ──────────────────────────
  const totalViews = stats?.totalViews ?? 0;
  const totalUniqueViews = Math.min(totalViews, stats?.totalUniqueViews ?? 0);
  const topCountries =
    stats?.topCountries && stats.topCountries.length > 0 ? stats.topCountries : [];
  const totalCountryViews = topCountries.reduce((sum, c) => sum + (c.count || 0), 0) || 1;

  // Unique Reader Conversion Ratio
  const readerConversionRate =
    totalViews > 0 ? Math.min(100, Math.round((totalUniqueViews / totalViews) * 100)) : 0;

  // ── Executive Lifecycle Metric Cards ───────────────────────
  const publishedCount = stats?.published ?? 0;
  const scheduledCount = stats?.scheduled ?? 0;
  const draftCount = stats?.draft ?? 0;
  const trashCount = stats?.trashed ?? 0;
  const totalPosts = stats?.total ?? 0;

  const pipelinePills = useMemo(
    () => [
      {
        key: 'All',
        label: 'ALL ARTICLES',
        count: totalPosts,
        dot: 'bg-blue-600',
        active: true,
        filter: 'All',
      },
      {
        key: 'published',
        label: 'PUBLISHED',
        count: publishedCount,
        dot: 'bg-emerald-500',
        active: false,
        filter: 'published',
      },
      {
        key: 'scheduled',
        label: 'SCHEDULED',
        count: scheduledCount,
        dot: 'bg-cyan-500',
        active: false,
        filter: 'scheduled',
      },
      {
        key: 'draft',
        label: 'DRAFTS',
        count: draftCount,
        dot: 'bg-amber-500',
        active: false,
        filter: 'draft',
      },
      {
        key: 'trash',
        label: 'TRASH',
        count: trashCount,
        dot: 'bg-rose-500',
        active: false,
        filter: 'trash',
      },
    ],
    [totalPosts, publishedCount, scheduledCount, draftCount, trashCount]
  );

  // ── Publication & Readership Timeline Data ─────────────────
  const chartDays = useMemo(() => {
    const countDays = parseInt(timeRange, 10);
    const map = new Map<string, number>();
    activity.forEach(a => map.set(a._id, a.count));

    // Sum of all published posts in the activity window
    const totalPubs = activity.reduce((sum, a) => sum + (a.count || 0), 0) || 1;

    const days: { date: string; label: string; count: number; viewsEst: number; wave2: number }[] =
      [];
    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);

    for (let i = countDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const pubCount = map.get(iso) || 0;

      // Allocate actual views bounded strictly by platform totalViews
      let viewsEst = 0;
      if (totalViews > 0) {
        if (pubCount > 0) {
          viewsEst = Math.max(1, Math.round((pubCount / totalPubs) * totalViews));
        } else if (iso === todayIso && activity.length === 0) {
          viewsEst = totalViews;
        }
      }
      viewsEst = Math.min(totalViews, viewsEst);

      const wave2 = viewsEst > 1 ? Math.max(1, Math.round(viewsEst * 0.5)) : viewsEst > 0 ? 1 : 0;

      days.push({
        date: iso,
        label,
        count: pubCount,
        viewsEst,
        wave2,
      });
    }
    return days;
  }, [activity, timeRange, totalViews]);

  const maxVal = Math.max(10, ...chartDays.map(d => Math.max(d.viewsEst, d.wave2)));

  // SVG Area Chart Dimensions
  const svgWidth = 720;
  const svgHeight = 175;
  const paddingX = 20;
  const paddingY = 24;

  const pointsViews = useMemo(() => {
    if (chartDays.length === 0) return [];
    const stepX = (svgWidth - paddingX * 2) / (chartDays.length - 1 || 1);
    return chartDays.map((d, i) => {
      const x = paddingX + i * stepX;
      const y = svgHeight - paddingY - (d.viewsEst / maxVal) * (svgHeight - paddingY * 2);
      return { x, y, data: d };
    });
  }, [chartDays, maxVal]);

  const pointsWave2 = useMemo(() => {
    if (chartDays.length === 0) return [];
    const stepX = (svgWidth - paddingX * 2) / (chartDays.length - 1 || 1);
    return chartDays.map((d, i) => {
      const x = paddingX + i * stepX;
      const y = svgHeight - paddingY - (d.wave2 / maxVal) * (svgHeight - paddingY * 2);
      return { x, y, data: d };
    });
  }, [chartDays, maxVal]);

  const areaPathViews = useMemo(
    () => getSvgCurvedPath(pointsViews, true, svgHeight - paddingY),
    [pointsViews]
  );
  const strokePathViews = useMemo(
    () => getSvgCurvedPath(pointsViews, false, svgHeight - paddingY),
    [pointsViews]
  );
  const strokePathWave2 = useMemo(
    () => getSvgCurvedPath(pointsWave2, false, svgHeight - paddingY),
    [pointsWave2]
  );

  // Active hover point
  const activeHoverPoint =
    hoveredPointIdx !== null && pointsViews[hoveredPointIdx] ? pointsViews[hoveredPointIdx] : null;

  // Audience country items from real telemetry
  const displayCountries = useMemo(() => {
    return topCountries.slice(0, 6);
  }, [topCountries]);

  return (
    <div className="space-y-8 lg:space-y-10 text-slate-800">
      {/* ── 1. Top Executive Editorial Header (Minimal Glass Blur) ───────── */}
      <div className="relative overflow-hidden rounded-2xl bg-white/60 hover:bg-white/75 backdrop-blur-md px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/60 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] transition-all duration-200">
        {/* Left Title with clean minimal badge */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0 border border-blue-500/15 shadow-2xs">
            <Zap className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Editorial Operations &amp; Intelligence
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Live article reach, readership metrics, and publication workflow
            </p>
          </div>
        </div>

        {/* Right Action Buttons Toolbar (Minimal Glass) */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap sm:flex-nowrap shrink-0">
          {/* Primary Action Button: Modern Solid Royal Blue */}
          <button
            type="button"
            onClick={onNewBlog}
            className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs hover:shadow transition-all duration-150 cursor-pointer shrink-0 border-0"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            <span>New Article</span>
          </button>

          {/* Secondary Action: Minimal Frosted Glass Capsule */}
          <button
            type="button"
            onClick={() => onNavigateToBlogs()}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-white/70 hover:bg-white/95 text-slate-700 hover:text-slate-950 font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/60 shadow-2xs transition-all duration-150 cursor-pointer shrink-0"
          >
            <span>Manage Posts</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {/* Tertiary Action: Minimal Frosted Glass Ghost */}
          <a
            href="/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-white/50 hover:bg-white/80 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/50 shadow-2xs transition-all duration-150 shrink-0"
            title="Open Public Blog in New Tab"
          >
            <span>View Blog</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </div>

      {/* ── 2. Bento Grid: 4 Core Intelligence KPI Cards (Minimal Glass Blur) ───────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {/* Card 1: Gross Impressions */}
        <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/85 backdrop-blur-md p-5 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_24px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Total Article Views
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <Eye className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 my-1">
            <p className="text-3xl font-bold text-slate-900 tracking-tight font-mono">
              {formatNumber(totalViews)}
            </p>
            {/* Clean Sparkline */}
            <div className="w-20 h-7">
              <svg viewBox="0 0 96 36" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="grossGlowAreaLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d="M 0 32 Q 28 32, 54 18 T 96 10 L 96 36 L 0 36 Z" fill="url(#grossGlowAreaLight)" />
                <path d="M 0 32 Q 28 32, 54 18 T 96 10" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
                <circle cx="96" cy="10" r="3" fill="#2563EB" />
              </svg>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry
            </span>
            <span className="text-slate-400 text-xs">All-time views</span>
          </div>
        </div>

        {/* Card 2: Unique Audience */}
        <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/85 backdrop-blur-md p-5 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_24px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Unique Audience
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 my-1">
            <p className="text-3xl font-bold text-slate-900 tracking-tight font-mono">
              {formatNumber(totalUniqueViews)}
            </p>
            {/* Clean Emerald Sparkline */}
            <div className="w-20 h-7">
              <svg viewBox="0 0 96 36" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="uniqueGlowAreaLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#059669" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d="M 0 34 Q 30 30, 56 22 T 96 8 L 96 36 L 0 36 Z" fill="url(#uniqueGlowAreaLight)" />
                <path d="M 0 34 Q 30 30, 56 22 T 96 8" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
                <circle cx="96" cy="8" r="3" fill="#059669" />
              </svg>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-700 text-[11px] font-medium font-mono">
              <ShieldCheck className="w-3 h-3" />
              {readerConversionRate}% Ratio
            </span>
            <span className="text-slate-400 text-xs">Distinct sessions</span>
          </div>
        </div>

        {/* Card 3: Top Market */}
        <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/85 backdrop-blur-md p-5 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_24px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Top Market
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          <div className="flex items-center gap-2.5 my-1">
            {topCountries.length > 0 ? (
              <>
                <FlagBadge code={topCountries[0].code} size="md" />
                <p className="text-2xl font-bold text-slate-900 tracking-tight truncate">
                  {topCountries[0].country || getCountryName(topCountries[0].code) || '—'}
                </p>
              </>
            ) : (
              <p className="text-xl font-bold text-slate-400">
                No Data
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between text-xs">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 text-[11px] font-medium font-mono">
              {topCountries[0]?.percentage ?? 0}% Share
            </span>
            <span className="text-slate-500 text-xs font-mono">
              {formatNumber(topCountries[0]?.count ?? 0)} views
            </span>
          </div>
        </div>

        {/* Card 4: Global Footprint */}
        <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/85 backdrop-blur-md p-5 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_24px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Global Footprint
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 my-1">
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-bold text-slate-900 tracking-tight font-mono">
                {topCountries.length}
              </p>
              <span className="text-xs font-medium text-slate-500">
                {topCountries.length === 1 ? 'country' : 'countries'}
              </span>
            </div>

            {/* Matrix of country flags */}
            {topCountries.length > 0 && (
              <div className="flex items-center -space-x-1">
                {topCountries.slice(0, 3).map(c => (
                  <FlagBadge key={c.code} code={c.code} size="sm" className="rounded-full shadow-2xs" />
                ))}
                {topCountries.length > 3 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-[9px] font-bold text-slate-600 shadow-2xs">
                    +{topCountries.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between text-xs">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 text-[11px] font-medium">
              Worldwide
            </span>
            <span className="text-slate-400 text-xs">Active Reach</span>
          </div>
        </div>
      </div>

      {/* ── 3. Middle Row: Readership Cadence (Left) & Editorial Pipeline (Right) ─ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Card: Readership Cadence & Impressions Trend */}
        <div className="lg:col-span-7 xl:col-span-8 relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md p-6 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100/60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Readership Cadence &amp; Impressions Trend
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Interactive telemetry curve over the selected time window
                  </p>
                </div>
              </div>

              {/* Time Range Pills (Minimal Segmented Control) */}
              <div className="flex items-center gap-1 p-1 bg-slate-900/5 backdrop-blur-sm rounded-xl border border-white/50 self-start sm:self-auto">
                {(['7', '14', '30'] as const).map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setTimeRange(r)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                      timeRange === r
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {r}D
                  </button>
                ))}
              </div>
            </div>

            {/* Smooth SVG Area Chart */}
            <div className="relative pt-6 pb-2">
              <div className="relative w-full h-48 sm:h-52">
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  preserveAspectRatio="none"
                  className="w-full h-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="trendBlueGradLight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal grid guide lines */}
                  <line
                    x1={paddingX}
                    y1={paddingY}
                    x2={svgWidth - paddingX}
                    y2={paddingY}
                    stroke="rgba(226, 232, 240, 0.7)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1={paddingX}
                    y1={svgHeight / 2}
                    x2={svgWidth - paddingX}
                    y2={svgHeight / 2}
                    stroke="rgba(226, 232, 240, 0.7)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1={paddingX}
                    y1={svgHeight - paddingY}
                    x2={svgWidth - paddingX}
                    y2={svgHeight - paddingY}
                    stroke="rgba(203, 213, 225, 0.8)"
                    strokeWidth="1"
                  />

                  {/* Secondary Cyan Wave Curve */}
                  {strokePathWave2 && (
                    <path
                      d={strokePathWave2}
                      fill="none"
                      stroke="#06B6D4"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Primary Area & Stroke Curve */}
                  {areaPathViews && <path d={areaPathViews} fill="url(#trendBlueGradLight)" />}
                  {strokePathViews && (
                    <path
                      d={strokePathViews}
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Active Hover Crosshair */}
                  {activeHoverPoint && (
                    <>
                      <line
                        x1={activeHoverPoint.x}
                        y1={paddingY}
                        x2={activeHoverPoint.x}
                        y2={svgHeight - paddingY}
                        stroke="#94A3B8"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                      <circle
                        cx={activeHoverPoint.x}
                        cy={activeHoverPoint.y}
                        r="4"
                        fill="#2563EB"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </>
                  )}

                  {/* Invisible hover slices */}
                  {pointsViews.map((p, idx) => {
                    const sliceWidth = (svgWidth - paddingX * 2) / (pointsViews.length || 1);
                    return (
                      <rect
                        key={idx}
                        x={p.x - sliceWidth / 2}
                        y={0}
                        width={sliceWidth}
                        height={svgHeight}
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPointIdx(idx)}
                        onMouseLeave={() => setHoveredPointIdx(null)}
                      />
                    );
                  })}
                </svg>

                {/* Floating Tooltip */}
                {activeHoverPoint && (
                  <div
                    style={{
                      left: `${(activeHoverPoint.x / svgWidth) * 100}%`,
                      top: `${Math.max(10, (activeHoverPoint.y / svgHeight) * 100 - 45)}%`,
                    }}
                    className="absolute -translate-x-1/2 pointer-events-none z-30 bg-slate-900/90 text-white p-2.5 rounded-xl shadow-xl backdrop-blur-md text-xs whitespace-nowrap space-y-1"
                  >
                    <div className="font-semibold text-slate-300 text-[11px]">
                      {activeHoverPoint.data.label}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-bold text-cyan-400">
                        <Eye className="w-3 h-3" />
                        {activeHoverPoint.data.viewsEst}{' '}
                        {activeHoverPoint.data.viewsEst === 1 ? 'view' : 'views'}
                      </span>
                      {activeHoverPoint.data.count > 0 && (
                        <span className="flex items-center gap-1 font-bold text-emerald-400">
                          {activeHoverPoint.data.count} published
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* X Axis dates */}
              <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 mt-2 px-4">
                <span>{chartDays[0]?.label || 'Sep 23'}</span>
                <span>{chartDays[Math.floor(chartDays.length / 2)]?.label || 'Oct 8'}</span>
                <span className="text-blue-600 font-bold">Today</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>
                Average Velocity:{' '}
                <strong className="text-slate-800 font-semibold">Active publishing telemetry online</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right Card: Editorial Pipeline & Lifecycle */}
        <div className="lg:col-span-5 xl:col-span-4 relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md p-6 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] transition-all duration-200 flex flex-col justify-between space-y-4 group">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100/60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Editorial Pipeline &amp; Lifecycle
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Click any status to filter posts</p>
                </div>
              </div>
            </div>

            {/* 5 Status Filter Rows (Minimal Glass Design) */}
            <div className="space-y-2 pt-3">
              {pipelinePills.map(p => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => onNavigateToBlogs(p.filter)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-150 cursor-pointer text-left border ${
                    p.active
                      ? 'bg-blue-500/10 text-blue-900 font-semibold border-blue-500/25 shadow-2xs'
                      : 'hover:bg-white/60 text-slate-700 font-medium border-transparent'
                  }`}
                >
                  {/* Left Label with Status Dot */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                    <span className="text-xs uppercase tracking-wider truncate font-semibold">
                      {p.label}
                    </span>
                  </div>

                  {/* Right Side Count Badge */}
                  <span
                    className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md ${
                      p.active
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'bg-slate-900/5 text-slate-600'
                    }`}
                  >
                    {p.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100/60 flex items-center justify-between text-xs text-slate-500">
            <span>Quick inventory filter</span>
            <button
              type="button"
              onClick={() => onNavigateToBlogs()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/70 hover:bg-white text-slate-700 hover:text-slate-950 font-semibold text-xs border border-white/60 shadow-2xs transition-all cursor-pointer"
            >
              <span>Manage Posts</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* ── 5. Audience Geography (Minimal Frosted Glass) ──────── */}
      <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md p-6 sm:p-7 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] transition-all duration-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Audience Geography
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Live international reader distribution across detected territories
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-emerald-700 bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry Active
            </span>
          </div>
        </div>

        {/* Main Map + Territory Leaderboard (12-Column Responsive Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left/Center: Interactive World Telemetry Map Canvas (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <WorldMapViewer
              countries={displayCountries}
              hoveredCode={hoveredCountryCode}
              onHoverCountry={setHoveredCountryCode}
              className="w-full"
            />
          </div>

          {/* Right Column: Tracked Territories List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2">
            {displayCountries.length > 0 ? (
              <div className="space-y-2">
                {displayCountries.map((c, idx) => {
                  const count = c.count || 0;
                  const pct =
                    c.percentage ?? Math.max(1, Math.round((count / totalCountryViews) * 100));
                  const countryTitle = c.country || getCountryName(c.code);
                  const isHovered = hoveredCountryCode?.toUpperCase() === c.code.toUpperCase();

                  return (
                    <div
                      key={c.code}
                      onMouseEnter={() => {
                        if (hoveredCountryCode !== c.code) setHoveredCountryCode(c.code);
                      }}
                      onMouseLeave={() => setHoveredCountryCode(null)}
                      className={`group p-3 rounded-xl transition-all duration-150 cursor-pointer border ${
                        isHovered
                          ? 'bg-blue-500/10 border-blue-500/25 text-blue-950 shadow-2xs'
                          : 'bg-white/40 hover:bg-white/70 border-white/60 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                              idx === 0
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-900/5 text-slate-600'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <FlagBadge code={c.code} size="md" />
                          <span
                            className="font-semibold text-slate-900 text-xs sm:text-sm tracking-tight whitespace-nowrap group-hover:text-blue-700 transition-colors"
                            title={countryTitle}
                          >
                            {countryTitle}
                          </span>

                          {idx === 0 && (
                            <span className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200/60">
                              Hub
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono font-semibold text-slate-900 text-xs">
                            {formatNumber(count)}{' '}
                            <span className="text-slate-400 font-normal">views</span>
                          </span>
                          <span className="font-semibold font-mono text-xs text-blue-800 bg-blue-500/10 px-2 py-0.5 rounded-md whitespace-nowrap">
                            {pct}% share
                          </span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="h-1.5 w-full bg-slate-900/5 rounded-full overflow-hidden mt-2">
                        <div
                          style={{ width: `${Math.max(4, pct)}%` }}
                          className="h-full rounded-full bg-blue-600 transition-all duration-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center p-8 bg-white/30 backdrop-blur-md rounded-xl border border-white/50 text-slate-500">
                <Globe className="w-8 h-8 mb-2 opacity-40 text-blue-600" />
                <p className="font-semibold text-sm text-slate-800">No Territory Telemetry</p>
                <p className="text-xs text-slate-400 mt-0.5">Reader locations will appear here as articles receive views.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 6. Top Performing Articles (Minimal Frosted Glass) ─ */}
      <div className="relative overflow-hidden rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md p-6 sm:p-7 border border-white/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] transition-all duration-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Top Performing Articles
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Most popular posts ranked by verified views and unique readers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onNavigateToBlogs()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 bg-white/70 hover:bg-white backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/60 shadow-2xs transition-all cursor-pointer"
            >
              <span>Manage Posts</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Compact, Clean Leaderboard Table */}
        <div className="overflow-x-auto rounded-xl bg-white/40 border border-white/60 shadow-2xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200/50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-2.5 px-3 w-12 text-center">#</th>
                <th className="py-2.5 px-4 min-w-[280px]">Article Details</th>
                <th className="py-2.5 px-4 w-32">Status</th>
                <th className="py-2.5 px-4 text-right w-28">Total Views</th>
                <th className="py-2.5 px-4 text-right w-28">Unique Readers</th>
                <th className="py-2.5 px-4 text-center w-40">Top Audience</th>
                <th className="py-2.5 px-3 text-right w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/60 text-sm">
              {topViewed && topViewed.length > 0 ? (
                topViewed.slice(0, 5).map((b, idx) => {
                  const countrySum = (b.countries || []).reduce(
                    (sum, c) => sum + (c.count || 0),
                    0
                  );
                  const tViews = Math.max(b.viewCount || 0, countrySum);
                  const uViews =
                    tViews > 0 ? Math.min(tViews, Math.max(b.uniqueViewCount ?? 0, 1)) : 0;
                  const sortedCountries =
                    b.countries && b.countries.length > 0
                      ? [...b.countries].sort((x, y) => (y.count || 0) - (x.count || 0))
                      : [];
                  const topC = sortedCountries.length > 0 ? sortedCountries[0] : null;

                  return (
                    <tr
                      key={b._id}
                      className="group hover:bg-white/50 transition-colors duration-150"
                    >
                      {/* Rank */}
                      <td className="py-2.5 px-3 text-center align-middle">
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[10px] font-bold ${
                            idx === 0
                              ? 'bg-amber-500/20 text-amber-900'
                              : 'bg-slate-900/5 text-slate-600'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </td>

                      {/* Article Details */}
                      <td className="py-2.5 px-4 align-middle">
                        <div className="flex items-center gap-3">
                          {b.featureImage ? (
                            <img
                              src={b.featureImage}
                              alt={b.title}
                              className="w-9 h-9 rounded-lg object-cover bg-white/50 border border-white/60 shadow-2xs shrink-0"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0 border border-blue-500/15 shadow-2xs">
                              <FileText className="w-4 h-4 stroke-[1.5]" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <p
                              onClick={() => onEditBlog(b)}
                              className="font-semibold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer text-sm truncate max-w-sm sm:max-w-md block leading-snug"
                              title={b.title}
                            >
                              {b.title}
                            </p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                              <span>
                                {b.date
                                  ? new Date(b.date).toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric',
                                    })
                                  : 'Draft'}
                              </span>
                              {b.category && b.category.length > 0 && (
                                <>
                                  <span className="text-slate-300">•</span>
                                  <span className="text-slate-600 font-medium px-1.5 py-0.2 rounded bg-slate-100/80 text-[10px]">
                                    {b.category[0]}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-2.5 px-4 align-middle">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {b.status}
                        </span>
                      </td>

                      {/* Total Views */}
                      <td className="py-2.5 px-4 text-right align-middle">
                        <span className="font-mono font-bold text-slate-900 text-sm leading-none block">
                          {formatNumber(tViews)}
                        </span>
                        <span className="text-[11px] text-slate-400 block font-normal mt-0.5 leading-none">
                          views
                        </span>
                      </td>

                      {/* Unique Readers */}
                      <td className="py-2.5 px-4 text-right align-middle">
                        <span className="font-mono font-medium text-slate-700 text-sm leading-none block">
                          {formatNumber(uViews)}
                        </span>
                        <span className="text-[11px] text-slate-400 block font-normal mt-0.5 leading-none">
                          readers
                        </span>
                      </td>

                      {/* Top Audience */}
                      <td className="py-2.5 px-4 text-center align-middle">
                        {topC ? (
                          <div className="inline-flex items-center gap-1.5 text-xs text-slate-800 font-medium bg-white/60 px-2 py-1 rounded-md border border-white/60">
                            <FlagBadge code={topC.code} size="sm" />
                            <span className="truncate max-w-[110px]">
                              {topC.country || getCountryName(topC.code)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-xs italic">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-3 text-right align-middle">
                        <div className="flex items-center justify-end gap-1">
                          {onViewAnalytics && (
                            <button
                              type="button"
                              onClick={() => onViewAnalytics(b)}
                              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white transition-all cursor-pointer"
                              title="Analytics Telemetry"
                            >
                              <BarChart3 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onEditBlog(b)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white transition-all cursor-pointer"
                            title="Edit Article"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-sm">
                    No articles recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 7. Bottom Banner: Editorial Excellence System (Minimal Glass) ───────── */}
      <div className="relative overflow-hidden rounded-xl bg-white/40 backdrop-blur-md px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/50 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-semibold text-slate-700">Teck Solar Publishing Guidelines &amp; Quality Controls</span>
        </div>
        <span className="font-mono text-slate-400">
          CMS v2.4 Enterprise
        </span>
      </div>
    </div>
  );
};
