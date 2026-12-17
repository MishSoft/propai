"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  RiDashboardLine,
  RiHome3Line,
  RiSettings3Line,
  RiUserHeartLine,
} from "react-icons/ri";
import { useUiStore } from "@/store/useUiStore";

interface SideLinksProps {
  onNavigate?: () => void;
  isDesktop: boolean;
}

export default function SideLinks({ onNavigate, isDesktop }: SideLinksProps) {
  const pathname = usePathname();
  const t = useTranslations("Navigation");
  const isSidebarCollapsed = useUiStore((state) => state.isSidebarCollapsed);
  const hasHydrated = useUiStore((state) => state._hasHydrated);
  const isDesktopCollapsed = isDesktop && isSidebarCollapsed;
  const transitionClass = hasHydrated
    ? "duration-300 motion-reduce:transition-none"
    : "transition-none duration-0";

  const links = [
    {
      id: 1,
      title: t("dashboard"),
      href: "/",
      icon: <RiDashboardLine size={18} />,
    },
    {
      id: 2,
      title: t("listings"),
      href: "/listings",
      icon: <RiHome3Line size={18} />,
    },
    {
      id: 3,
      title: t("buyers"),
      href: "/buyers",
      icon: <RiUserHeartLine size={18} />,
    },
    {
      id: 4,
      title: t("settings"),
      href: "/settings",
      icon: <RiSettings3Line size={18} />,
    },
  ];

  return (
    <nav className="flex flex-col gap-3 w-full">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.id}
            href={link.href}
            onClick={onNavigate}
            aria-label={link.title}
            className={`flex relative items-center rounded-2xl text-sm font-bold ${
              hasHydrated
                ? "transition-[width,height,gap,padding,margin,background-color,color,border-color,box-shadow,transform]"
                : "transition-none"
            } ${transitionClass} group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1 ${
              isDesktopCollapsed
                ? "w-12 h-12 p-0 mx-auto justify-center gap-0"
                : "w-full px-3.5 py-4 gap-3.5"
            } ${
              isActive
                ? "bg-linear-to-b from-purple-600 to-purple-700 text-white border border-purple-500/40 shadow-xs active:scale-[0.98]"
                : "text-slate-600 border border-transparent hover:bg-linear-to-b hover:from-white hover:to-slate-50/70 hover:border-slate-200/75 hover:text-slate-900 shadow-2xs"
            }`}
          >
            {isDesktopCollapsed && (
              <span
                className={`pointer-events-none opacity-0 group-hover:opacity-100 absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50 whitespace-nowrap text-xs font-bold bg-slate-900/95 border border-slate-800 px-3 py-1.5 rounded-xl text-white shadow-xl backdrop-blur-xs ${
                  hasHydrated
                    ? "transition-opacity duration-200"
                    : "transition-none duration-0"
                }`}
              >
                {link.title}
              </span>
            )}

            <span
              className={`shrink-0 inline-flex items-center justify-center ${
                hasHydrated
                  ? "transition-[transform,color] duration-200"
                  : "transition-none duration-0"
              } ${
                isActive
                  ? "text-white"
                  : "text-slate-400 group-hover:text-purple-600 group-hover:scale-105"
              }`}
            >
              {link.icon}
            </span>

            <span
              className={`min-w-0 tracking-tight text-xs whitespace-nowrap overflow-hidden ${
                hasHydrated
                  ? "transition-[max-width,opacity] duration-300"
                  : "transition-none duration-0"
              } ${
                isDesktopCollapsed
                  ? "max-w-0 opacity-0 hidden"
                  : "max-w-44 opacity-100"
              }`}
            >
              {link.title}
            </span>

            {isActive && (
              <div
                className={`shrink-0 rounded-full bg-white/95 shadow-2xs ${
                  hasHydrated
                    ? "transition-[width,height,opacity,margin] duration-300"
                    : "transition-none duration-0"
                } ${
                  isDesktopCollapsed
                    ? "hidden"
                    : "w-1.5 h-1.5 opacity-100 ml-auto"
                }`}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
