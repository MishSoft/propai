import { useTranslations } from "next-intl";
import React from "react";
import { HiOutlineDownload } from "react-icons/hi";

export default function ExportData() {
  const t = useTranslations("Dashboard");

  return (
    <button
      type="button"
      className="group flex items-center gap-2 px-4 py-2.5 bg-linear-to-b from-white to-slate-50/60 border border-slate-200/80 rounded-xl text-sm font-semibold text-slate-700 shadow-2xs hover:from-white hover:to-indigo-50/40 hover:border-indigo-200/90 hover:text-slate-900 transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-1"
    >
      <HiOutlineDownload
        size={18}
        className="text-slate-500 transition-transform duration-200 group-hover:text-indigo-600 group-hover:translate-y-0.5"
      />
      <span>{t("export_data")}</span>
    </button>
  );
}
