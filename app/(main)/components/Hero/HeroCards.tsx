import type { IconType } from "react-icons";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";

interface HeroCardsProps {
  title: string;
  icon: IconType;
  number?: string | number;
  increment: string;
  priceValue?: number | string;
}

export default function HeroCards({
  title,
  icon: Icon,
  number,
  increment = "0",
  priceValue,
}: HeroCardsProps) {
  const isNegative = increment.startsWith("-");

  return (
    <div className="relative overflow-hidden p-6 rounded-2xl border border-slate-200/75 flex flex-col gap-5 w-full bg-linear-to-b from-white to-slate-50/40 shadow-2xs">
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-60 ${
          isNegative ? "bg-rose-400/10" : "bg-indigo-400/10"
        }`}
      />

      <div className="relative flex items-center justify-between gap-3">
        <h3 className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em]">
          {title}
        </h3>

        <div className="shrink-0 p-2.5 bg-white rounded-xl text-slate-500 border border-slate-200/70 shadow-2xs">
          <Icon size={22} />
        </div>
      </div>

      <div className="relative flex flex-col gap-1">
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter tabular-nums">
          {priceValue ?? number ?? 0}
        </h2>

        <div
          className={`flex items-center gap-2 text-xs font-black uppercase tracking-wider ${
            isNegative ? "text-rose-600" : "text-emerald-600"
          }`}
        >
          <span
            className={`flex items-center justify-center p-1 rounded-full ${
              isNegative
                ? "bg-rose-50 ring-1 ring-rose-200/70"
                : "bg-emerald-50 ring-1 ring-emerald-200/70"
            }`}
          >
            {isNegative ? (
              <FaArrowTrendDown size={12} />
            ) : (
              <FaArrowTrendUp size={12} />
            )}
          </span>
          <span className="tabular-nums">{increment.replace("-", "")}</span>
        </div>
      </div>
    </div>
  );
}
