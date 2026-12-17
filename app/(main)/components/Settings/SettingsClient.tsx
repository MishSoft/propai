"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { FaCreditCard, FaGlobe, FaLock, FaRobot, FaUser } from "react-icons/fa";
import type { SettingsTab, UserSettings } from "@/types/settings";
import LocaleSwitcher from "../../settings/LocaleSwitcher";
import AISettings from "./AISettings";
import BillingSection from "./BillingSection";
import ProfileSection from "./ProfileSection";
import SecuritySection from "./SecuritySection";

interface SettingsClientProps {
  user?: UserSettings;
}

export default function SettingsClient({ user }: SettingsClientProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const t = useTranslations("Settings");

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="relative flex items-center justify-center h-8 w-8">
          <span className="absolute inset-0 rounded-full border-2 border-purple-500/20" />
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-transparent border-t-purple-600 border-r-purple-500/50" />
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: "profile", label: t("profile"), icon: <FaUser /> },
    { id: "general", label: t("language"), icon: <FaGlobe /> },
    { id: "security", label: t("security"), icon: <FaLock /> },
    { id: "ai", label: t("ai_preferences"), icon: <FaRobot /> },
    { id: "billing", label: t("billing"), icon: <FaCreditCard /> },
  ] as const;

  return (
    <div className="flex flex-col md:flex-row gap-8 mt-8">
      <aside className="w-full md:w-72 flex flex-col gap-3 shrink-0">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`group flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1 ${
                isActive
                  ? "bg-linear-to-b from-purple-600 to-purple-700 text-white shadow-xs active:scale-[0.98]"
                  : "bg-linear-to-b from-white to-slate-50/50 text-slate-600 border border-slate-200/75 shadow-2xs hover:border-purple-200/90 hover:to-purple-50/30 hover:text-slate-900"
              }`}
            >
              <span
                className={`text-base transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 group-hover:text-purple-600"
                }`}
              >
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </aside>

      <main className="flex-1 min-w-0 min-h-125">
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          {activeTab === "profile" && <ProfileSection user={user} />}
          {(activeTab as string) === "general" && (
            <section className="glass-card relative overflow-hidden p-10 rounded-2xl border border-slate-200/80 bg-linear-to-b from-white to-slate-50/40 shadow-2xs">
              <div className="relative flex flex-col gap-1.5 pl-4 mb-8">
                <span className="absolute left-0 top-0.5 bottom-0.5 w-1 rounded-full bg-linear-to-b from-purple-500/80 via-purple-400/40 to-slate-200" />
                <h3 className="text-2xl font-black tracking-tighter uppercase bg-linear-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
                  {t("language")}
                </h3>
              </div>
              <LocaleSwitcher />
            </section>
          )}
          {activeTab === "security" && (
            <SecuritySection
              authProviders={user.authProviders}
              hasLocalPassword={user.hasLocalPassword}
            />
          )}
          {activeTab === "ai" && <AISettings initialTone={user.aiTone} />}
          {activeTab === "billing" && (
            <BillingSection plan={user?.plan ?? "free"} />
          )}
        </div>
      </main>
    </div>
  );
}
