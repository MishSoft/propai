import Link from "next/link";
import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FiChevronRight } from "react-icons/fi"; // სურვილისამებრ, ლამაზი დეტალისთვის

interface ActivityCardProps {
  icon: IconType;
  text: string;
  time: string;
}

export default function ActivityCard({
  icon: Icon,
  text,
  time,
}: ActivityCardProps) {
  const t = useTranslations("Dashboard");

  return (
    <Link
      href="/"
      className="group relative flex items-center justify-between px-5 py-4 w-full gap-5 transition-all duration-300 ease-out hover:bg-slate-50/80 border-b border-slate-100 last:border-none cursor-pointer"
    >
      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-0 w-1 rounded-r-full bg-purple-500 transition-all duration-300 group-hover:h-8" />

      <div className="flex items-center gap-5 min-w-0">
        <div className="shrink-0 flex items-center justify-center p-3 rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-200/60 shadow-xs transition-all duration-300 group-hover:bg-white group-hover:text-purple-600 group-hover:ring-purple-100 group-hover:shadow-md group-hover:scale-105">
          <Icon size={20} />
        </div>

        <div className="flex flex-col gap-0.5 min-w-0">
          <h2
            className="text-md flex items-center gap-1.5 font-bold text-slate-900 truncate"
            title={text}
          >
            <span className="shrink-0">{t("new_listing")}:</span>
            <span className="text-sm font-medium capitalize text-slate-600 truncate transition-colors duration-200 group-hover:text-slate-900">
              {text}
            </span>
          </h2>

          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 shrink-0" />
            <span className="text-slate-400 text-[11px] font-semibold capitalize tracking-wider">
              {time}
            </span>
          </div>
        </div>
      </div>

      <div className="shrink-0 text-slate-300 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-purple-500">
        <FiChevronRight size={18} />
      </div>
    </Link>
  );
}
