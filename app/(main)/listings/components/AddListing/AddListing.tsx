"use client";
import { useTranslations } from "next-intl";
import React from "react";
import { IoAddSharp } from "react-icons/io5";
import { useUiStore } from "@/store/useUiStore";

export default function AddListing() {
  const openModal = useUiStore((state) => state.openListingModal);
  const t = useTranslations("Listings");

  return (
    <div className="flex items-center justify-center">
      <button
        type="button"
        onClick={openModal}
        aria-label={t("addNew")}
        className="group flex items-center gap-2 p-2.5 md:py-2.5 md:px-5 rounded-xl bg-linear-to-b from-purple-600 to-purple-700 text-white shadow-xs hover:from-purple-500 hover:to-purple-600 hover:shadow-md transition-all duration-200 ease-out cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1"
      >
        <IoAddSharp
          aria-hidden="true"
          size={22}
          className="stroke-[20px] transition-transform duration-200 group-hover:rotate-90"
        />
        <span className="text-sm hidden md:block font-bold tracking-wide">
          {t("addNew")}
        </span>
      </button>
    </div>
  );
}
