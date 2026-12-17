"use client";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import NotificationBtn from "../../listings/components/Header/NotificationBtn";
import ExportData from "./ExportData";

const ShareLink = dynamic(() => import("../ShareLink"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="relative overflow-hidden h-10 w-32 rounded-xl bg-linear-to-b from-white to-slate-50/70 border border-slate-200/75 shadow-2xs flex items-center gap-2.5 px-3"
    >
      <span className="h-4 w-4 rounded-md bg-purple-500/15 shrink-0 animate-pulse" />
      <span className="h-2.5 flex-1 rounded-full bg-slate-200/80 animate-pulse" />
    </div>
  ),
});

interface HeaderProps {
  agentId: string;
}

export default function Header({ agentId }: HeaderProps) {
  const t = useTranslations("Dashboard");

  return (
    <header className="relative w-full pb-8 mb-8 border-b border-slate-200/70 flex flex-col gap-6">
      <div className="pointer-events-none absolute -top-4 left-0 right-1/2 h-24 bg-linear-to-r from-purple-500/5 via-slate-500/5 to-transparent blur-2xl" />

      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="relative flex flex-col gap-1.5 pl-4">
          <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-linear-to-b from-purple-500/80 via-purple-400/40 to-slate-200" />

          <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase bg-linear-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
            {t("welcome")}
          </h2>

          <p className="text-slate-500 text-sm md:text-base max-w-lg font-medium leading-relaxed">
            {t("tagline")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="fixed md:relative bottom-8 right-6 md:bottom-auto md:right-auto z-50 md:z-auto">
            <div className="flex flex-col md:flex-row items-center gap-3 bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none p-3 md:p-0 rounded-2xl shadow-xl shadow-slate-900/10 md:shadow-none border border-slate-200/80 md:border-none ring-1 ring-slate-900/5 md:ring-0">
              <NotificationBtn />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShareLink agentId={agentId} />
            <div className="h-10 w-px bg-linear-to-b from-transparent via-slate-200 to-transparent hidden sm:block" />
            <ExportData />
          </div>
        </div>
      </div>
    </header>
  );
}
