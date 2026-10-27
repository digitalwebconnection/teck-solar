import React from "react";
import { Menu, LayoutDashboard, FileText, Power, X } from "lucide-react";

type Tab = "overview" | "blogs";

interface BlogSidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (c: boolean) => void;
  handleLogoutClick: () => void;
}

interface NavItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  collapsed: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  active,
  collapsed,
  onClick,
}) => (
  <div className="relative group w-full flex justify-center">
    <button
      onClick={onClick}
      className={`group relative overflow-hidden w-full flex items-center ${
        collapsed ? "justify-center px-0 h-10 w-10 mx-auto" : "justify-start gap-3 px-3.5 py-2.5"
      } rounded-xl transition-all duration-150 cursor-pointer border ${
        active
          ? "bg-white/80 text-blue-600 font-semibold border-white/90 shadow-[0_4px_16px_-4px_rgba(37,99,235,0.12)] backdrop-blur-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50 font-medium border-transparent hover:border-white/50 backdrop-blur-xs"
      }`}
      aria-label={label}
    >
      <Icon
        className={`w-4 h-4 shrink-0 transition-colors ${
          active
            ? "text-blue-600 stroke-[2.2]"
            : "text-slate-400 group-hover:text-slate-700 stroke-[1.8]"
        }`}
      />

      {!collapsed && (
        <span
          className={`text-xs sm:text-sm tracking-tight truncate ${
            active ? "font-semibold text-slate-900" : "font-medium text-slate-600"
          }`}
        >
          {label}
        </span>
      )}

      {/* Clean micro dot for active indicator */}
      {active && !collapsed && (
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-auto shrink-0 shadow-2xs" />
      )}
    </button>

    {/* Tooltip shown on hover when collapsed */}
    {collapsed && (
      <div
        role="tooltip"
        className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 px-2.5 py-1 text-xs font-medium text-white bg-slate-900/90 backdrop-blur-md rounded-lg shadow-xl border-0 whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 ease-out select-none"
      >
        {label}
      </div>
    )}
  </div>
);

export const BlogSidebar: React.FC<BlogSidebarProps> = ({
  activeTab,
  setActiveTab,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isCollapsed,
  setIsCollapsed,
  handleLogoutClick,
}) => {
  const nav = (tab: Tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <aside
      className={`
        fixed md:static inset-y-0 left-0 z-50 md:z-30
        bg-white/60 hover:bg-white/70 backdrop-blur-xl border-r border-white/60 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.05)]
        transform transition-all duration-300 ease-in-out flex flex-col select-none relative
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        ${isCollapsed ? "md:w-[76px] overflow-visible" : "w-[260px] md:w-[240px]"}
      `}
    >
      {/* Header */}
      <div
        className={`h-16 ${
          isCollapsed ? "px-2.5 justify-center" : "px-4 justify-between"
        } border-b border-white/60 flex items-center shrink-0`}
      >
        {!isCollapsed && (
          <div className="animate-in fade-in zoom-in duration-200 flex items-center h-full">
            <img
              src="/images/logo/logo.svg"
              alt="Teck Solar"
              className="h-7 w-auto object-contain select-none pointer-events-none drop-shadow-2xs"
            />
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex p-1.5 rounded-xl bg-white/60 hover:bg-white/90 text-slate-600 hover:text-slate-900 border border-white/60 shadow-2xs backdrop-blur-md transition-all cursor-pointer active:scale-95"
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <Menu className="w-4 h-4 pointer-events-none" />
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden p-1.5 rounded-xl bg-white/60 hover:bg-white/90 text-slate-600 hover:text-slate-900 border border-white/60 shadow-2xs backdrop-blur-md transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Nav Items */}
      <div
        className={`p-3 flex-1 ${isCollapsed ? "overflow-visible" : "overflow-y-auto"}`}
        data-lenis-prevent
      >
        <nav className="space-y-1.5">
          <NavItem
            icon={LayoutDashboard}
            label="Overview"
            active={activeTab === "overview"}
            collapsed={isCollapsed}
            onClick={() => nav("overview")}
          />
          <NavItem
            icon={FileText}
            label="Blog Posts"
            active={activeTab === "blogs"}
            collapsed={isCollapsed}
            onClick={() => nav("blogs")}
          />
        </nav>
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-white/60 flex flex-col items-center shrink-0">
        <button
          onClick={handleLogoutClick}
          className={`group relative overflow-hidden w-full flex items-center ${
            isCollapsed ? "justify-center px-0 h-10 w-10 mx-auto" : "justify-center gap-2 px-3.5 py-2"
          } rounded-xl text-slate-600 hover:text-rose-600 bg-white/40 hover:bg-rose-50/80 border border-white/60 hover:border-rose-200/70 backdrop-blur-md transition-all duration-150 cursor-pointer shadow-2xs active:scale-95`}
          aria-label="Logout"
        >
          <Power className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-rose-600 stroke-[2] transition-colors" />
          {!isCollapsed && (
            <span className="font-semibold text-xs tracking-wider uppercase">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};
