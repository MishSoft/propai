"use client";
import { useTranslations } from "next-intl";
import React from "react";
import { IoNotifications } from "react-icons/io5";
import { useNotificationStore } from "@/store/useNotificationStore";

// Presentational bell: polling, drawer, and toasts live in NotificationCenter (mounted once in the (main) layout).
export default function NotificationBtn() {
  const t = useTranslations("Notifications");
  const undoneCount = useNotificationStore((state) =>
    state.notifications.reduce((count, n) => (n.isDone ? count : count + 1), 0),
  );
  const openNotifications = useNotificationStore(
    (state) => state.openNotifications,
  );

  const label =
    undoneCount > 0
      ? t("button_label_count", { count: undoneCount })
      : t("button_label");

  return (
    <button
      type="button"
      onClick={openNotifications}
      aria-label={label}
      title={label}
      className={`relative group p-2.5 flex items-center justify-center rounded-xl border transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1 ${
        undoneCount > 0
          ? "bg-linear-to-b from-white to-purple-50/40 border-purple-200/80 shadow-xs hover:border-purple-300/90 hover:bg-purple-50/60"
          : "bg-linear-to-b from-white to-slate-50/50 border-slate-200/75 shadow-2xs hover:bg-slate-50 hover:border-slate-300/80"
      }`}
    >
      <IoNotifications
        size={22}
        aria-hidden="true"
        className={`transition-transform duration-200 group-hover:scale-105 ${
          undoneCount > 0
            ? "text-purple-600"
            : "text-slate-500 group-hover:text-purple-600"
        }`}
      />

      {undoneCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-linear-to-tr from-rose-600 to-rose-500 px-1 text-[10px] font-bold leading-none text-white shadow-xs tabular-nums"
        >
          {undoneCount > 99 ? "99+" : undoneCount}
        </span>
      )}
    </button>
  );
}
