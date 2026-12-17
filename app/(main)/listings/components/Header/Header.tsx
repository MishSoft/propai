import { useTranslations } from "next-intl";
import React from "react";
import AddListing from "../AddListing/AddListing";
import NotificationBtn from "./NotificationBtn";

export default function Header() {
  const t = useTranslations("Listings");

  return (
    <header className="relative flex items-center justify-between w-full bg-transparent">
      <div className="relative flex flex-col gap-1 pl-4">
        {/* მსუბუქი ვერტიკალური აქცენტის ხაზი */}
        <span className="absolute left-0 top-0.5 bottom-0.5 w-1 rounded-full bg-linear-to-b from-purple-500/80 via-purple-400/40 to-slate-200" />

        <h2 className="text-2xl md:text-3xl font-bold tracking-tight bg-linear-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
          {t("page_title")}
        </h2>

        <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed">
          {t("page_subtitle")}
        </p>
      </div>

      <div className="fixed md:relative bottom-8 right-6 md:bottom-auto md:right-auto z-50 md:z-auto">
        <div className="flex flex-col md:flex-row items-center gap-3 bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none p-3 md:p-0 rounded-2xl shadow-xl shadow-slate-900/10 md:shadow-none border border-slate-200/80 md:border-none ring-1 ring-slate-900/5 md:ring-0">
          <NotificationBtn />
          <AddListing />
        </div>
      </div>
    </header>
  );
}
