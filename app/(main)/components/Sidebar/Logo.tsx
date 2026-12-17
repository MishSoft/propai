"use client";

import { RiBankCardLine } from "react-icons/ri";
import { useUiStore } from "@/store/useUiStore";

interface LogoProps {
  isDesktop: boolean;
}

export default function Logo({ isDesktop }: LogoProps) {
  const isSidebarCollapsed = useUiStore((state) => state.isSidebarCollapsed);
  const hasHydrated = useUiStore((state) => state._hasHydrated);
  const isDesktopCollapsed = isDesktop && isSidebarCollapsed;
  const transitionClass = hasHydrated
    ? "duration-300 motion-reduce:transition-none"
    : "transition-none duration-0";

  return (
    <div
      className={`flex items-center ${hasHydrated ? "transition-[gap,padding]" : "transition-none"} ${transitionClass} ${
        isDesktopCollapsed
          ? "justify-center gap-0 p-0"
          : "gap-2.5 py-0.5 xl:px-1.5"
      }`}
    >
      <div
        className={`bg-linear-to-b from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shrink-0 border border-purple-400/30 shadow-2xs ${
          hasHydrated
            ? "transition-[width,height,padding] duration-300"
            : "transition-none duration-0"
        } ${isDesktopCollapsed ? "w-10 h-10 p-0" : "p-2"}`}
      >
        <RiBankCardLine className="text-white size-4 2xl:size-5" />
      </div>

      <div
        className={`min-w-0 flex flex-col leading-none whitespace-nowrap overflow-hidden ${
          hasHydrated
            ? "transition-[max-width,opacity] duration-300"
            : "transition-none duration-0"
        } ${isDesktopCollapsed ? "max-w-0 opacity-0 hidden" : "max-w-32 opacity-100"}`}
      >
        <h1 className="font-black text-base tracking-tighter text-slate-900 uppercase">
          Prop
          <span className="bg-linear-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
            AI
          </span>
        </h1>
        <span className="mt-0.5 text-slate-500 text-[9px] uppercase tracking-[0.18em] font-black">
          SaaS Dashboard
        </span>
      </div>
    </div>
  );
}
