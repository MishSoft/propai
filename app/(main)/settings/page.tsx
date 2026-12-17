import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";
import { DEFAULT_AI_TONE, isAiTone } from "@/lib/ai-tone";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import SettingsClient from "../components/Settings/SettingsClient";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("Settings");

  if (!session?.user) {
    redirect("/login");
  }

  const dbUser = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      phone: true,
      image: true,
      aiTone: true,
      password: true,
      accounts: {
        select: {
          provider: true,
        },
      },
    },
  });
  const aiTone = isAiTone(dbUser?.aiTone) ? dbUser.aiTone : DEFAULT_AI_TONE;
  const freshUser = {
    ...session.user,
    name: dbUser?.name ?? session.user.name,
    phone: dbUser?.phone ?? null,
    image: dbUser?.image ?? session.user.image,
    aiTone,
    hasLocalPassword: !!dbUser?.password,
    authProviders: dbUser?.accounts.map((account) => account.provider) ?? [],
  };

  return (
    <div className="max-w-350 mx-auto ">
      <header className="relative mb-12 pb-6 border-b border-slate-200/70">
        <div className="pointer-events-none absolute -top-4 left-0 right-1/2 h-24 bg-linear-to-r from-purple-500/5 via-slate-500/5 to-transparent blur-2xl" />

        <div className="relative flex flex-col gap-2 pl-4">
          <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-linear-to-b from-purple-500/80 via-purple-400/40 to-slate-200" />

          <h1 className="text-4xl font-black tracking-tighter uppercase bg-linear-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
            {t("title")}
          </h1>

          <p className="flex items-center gap-2 text-slate-500 mt-2 text-sm font-bold uppercase tracking-wide leading-relaxed">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500/80 shrink-0" />
            <span>
              Update your account security and application preferences.
            </span>
          </p>
        </div>
      </header>

      <SettingsClient user={freshUser} />
    </div>
  );
}
