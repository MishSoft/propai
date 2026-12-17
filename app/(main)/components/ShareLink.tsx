"use client";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function ShareLink({ agentId }: { agentId: string }) {
  const t = useTranslations("Dashboard");
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    if (!agentId) return;
    setShareUrl(`${window.location.origin}/agent/${agentId}/contact`);
  }, [agentId]);

  const handleCopy = async () => {
    try {
      if (!shareUrl) return;
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error(`Failed to copy the share link to clipboard: ${error}`);
    }
  };

  return (
    <div className="bg-linear-to-r from-indigo-50/50 via-white to-slate-50/70 border border-slate-200/80 p-4 rounded-2xl flex items-center justify-between gap-4 w-full md:w-auto shadow-2xs">
      <div className="hidden min-w-0 flex-1 sm:block">
        <h3 className="text-slate-800 font-bold text-xs">{t("public_link")}</h3>
        <p className="text-slate-500 text-[10px] font-medium">
          {t("share_with_clients")}
        </p>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={`group flex min-w-0 max-w-full cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-1 ${
          copied
            ? "bg-linear-to-b from-emerald-50/80 to-white border-emerald-200/90 text-emerald-700 shadow-2xs"
            : "bg-linear-to-b from-white to-slate-50/60 border-slate-200/80 text-slate-700 shadow-2xs hover:from-white hover:to-indigo-50/40 hover:border-indigo-200/90 hover:text-slate-900"
        }`}
      >
        {copied ? (
          <FiCheck className="shrink-0 text-emerald-600 transition-transform duration-200 scale-110" />
        ) : (
          <FiCopy className="shrink-0 text-slate-500 transition-all duration-200 group-hover:text-indigo-600 group-hover:scale-105" />
        )}
        <span className="min-w-0 wrap-break-word">
          {copied ? t("copied") : t("copy_invite_link")}
        </span>
      </button>
    </div>
  );
}
