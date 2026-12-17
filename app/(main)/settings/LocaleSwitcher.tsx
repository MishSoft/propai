"use client";

import * as Select from "@radix-ui/react-select";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useTransition } from "react";

const LOCALES = [
  { value: "ka", label: "ქართული (KA)" },
  { value: "en", label: "English (EN)" },
  { value: "ru", label: "Русский (RU)" },
] as const;

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function onSelectChange(nextLocale: string) {
    if (nextLocale === locale) return;
    startTransition(() => {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000`;
      router.refresh();
      window.location.reload();
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <label
        id="locale-switcher-label"
        htmlFor="locale-switcher-trigger"
        className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1"
      >
        Language Selection
      </label>

      <div className="max-w-sm">
        <Select.Root
          value={locale}
          disabled={isPending}
          onValueChange={onSelectChange}
        >
          <Select.Trigger
            id="locale-switcher-trigger"
            aria-labelledby="locale-switcher-label"
            className="group/trigger inline-flex w-full items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200/80 bg-linear-to-b from-white to-slate-50/50 shadow-2xs hover:border-purple-200/90 hover:to-purple-50/20 text-slate-900 font-black text-xs uppercase tracking-widest focus-visible:bg-white focus-visible:border-purple-500/80 focus-visible:ring-4 focus-visible:ring-purple-500/10 data-[state=open]:bg-white data-[state=open]:border-purple-400/90 data-[state=open]:ring-4 data-[state=open]:ring-purple-500/10 outline-none transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Select.Value />
            <Select.Icon
              aria-hidden="true"
              className="shrink-0 text-slate-400 transition-all duration-200 group-hover/trigger:text-purple-600 group-data-[state=open]/trigger:rotate-180 group-data-[state=open]/trigger:text-purple-600"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </Select.Icon>
          </Select.Trigger>

          <Select.Portal>
            <Select.Content
              position="popper"
              align="start"
              sideOffset={6}
              collisionPadding={8}
              className="z-[1300] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-1.5 text-slate-700 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 duration-150 ease-out"
            >
              <Select.Viewport className="p-1 flex flex-col gap-1">
                {LOCALES.map((item) => (
                  <Select.Item
                    key={item.value}
                    value={item.value}
                    className="relative flex items-center justify-between rounded-xl py-3 pl-3.5 pr-9 text-xs font-black uppercase tracking-widest text-slate-700 outline-none cursor-pointer select-none transition-colors data-[highlighted]:bg-purple-50/80 data-[highlighted]:text-purple-700 data-[state=checked]:bg-purple-50/60 data-[state=checked]:text-purple-700"
                  >
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator className="absolute right-3 inline-flex items-center text-purple-600">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>
    </div>
  );
}
