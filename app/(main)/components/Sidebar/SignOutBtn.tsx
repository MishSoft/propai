"use client";

import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { CgSpinner } from "react-icons/cg";
import { RiLogoutBoxLine } from "react-icons/ri";
import { useUiStore } from "@/store/useUiStore";

type SignOutBtnType = {
  isDesktop: boolean;
};

export default function SignOutBtn({ isDesktop }: SignOutBtnType) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const t = useTranslations("Common");
  const isSidebarCollapsed = useUiStore((state) => state.isSidebarCollapsed);
  const hasHydrated = useUiStore((state) => state._hasHydrated);
  const isDesktopCollapsed = isDesktop && isSidebarCollapsed;
  const transitionClass = hasHydrated
    ? "duration-300 motion-reduce:transition-none"
    : "transition-none duration-0";

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    try {
      await signOut({ callbackUrl: "/login" });
    } catch (error) {
      console.error("Sign out error:", error);
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isLoggingOut}
      aria-label={t("logout")}
      className={`group flex items-center rounded-2xl text-slate-600 font-bold border shadow-2xs cursor-pointer active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/70 focus-visible:ring-offset-1 ${
        hasHydrated
          ? "transition-[width,height,gap,padding,margin,background-color,color,border-color,transform,opacity]"
          : "transition-none"
      } ${transitionClass} ${
        isDesktopCollapsed
          ? "w-12 h-12 p-0 mx-auto justify-center gap-0 bg-linear-to-b from-white to-slate-50/70 border-slate-200/75 hover:from-white hover:to-rose-50/70 hover:border-rose-200/80 hover:text-rose-600"
          : "w-full justify-start gap-4 px-5 py-4 border-transparent hover:bg-linear-to-b hover:from-white hover:to-rose-50/60 hover:border-rose-200/75 hover:text-rose-600"
      }`}
    >
      <span
        className={`shrink-0 inline-flex items-center justify-center text-slate-400 group-hover:text-rose-600 ${
          hasHydrated
            ? "transition-[transform,color] duration-200 group-hover:scale-105"
            : ""
        }`}
      >
        {isLoggingOut ? (
          <CgSpinner className="animate-spin size-5 text-rose-600" />
        ) : (
          <RiLogoutBoxLine size={18} />
        )}
      </span>

      <span
        className={`min-w-0 overflow-hidden whitespace-nowrap text-xs tracking-tight capitalize ${
          hasHydrated
            ? "transition-[max-width,opacity] duration-300"
            : "transition-none duration-0"
        } ${
          isDesktopCollapsed
            ? "max-w-0 opacity-0 pointer-events-none hidden"
            : "max-w-20 opacity-100"
        }`}
      >
        {t("logout")}
      </span>
    </button>
  );
}
