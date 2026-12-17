"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import React, { Suspense, useEffect, useState } from "react";
import type { Buyer } from "@/types/buyer";
import { BuyerList } from "../components/BuyerList/BuyerList";
import { BuyerListSkeleton } from "../components/BuyerList/BuyerListSkeleton";
import { BuyerModal } from "../components/BuyerModal/BuyerModal";

function BuyersPageContent() {
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = useTranslations("Buyers");
  const common = useTranslations("Common");
  const router = useRouter();
  const searchParams = useSearchParams();
  const buyerIdParam = searchParams.get("buyerId");

  useEffect(() => {
    const fetchBuyers = async () => {
      try {
        const res = await fetch("/api/buyers");
        const data = await res.json();
        setBuyers(data as Buyer[]);
      } catch (err) {
        console.error("Failed to fetch buyers", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBuyers();
  }, []);

  useEffect(() => {
    if (!buyerIdParam) return;

    let ignore = false;
    const openBuyerFromUrl = async () => {
      try {
        const res = await fetch(
          `/api/buyers/${encodeURIComponent(buyerIdParam)}`,
        );
        if (ignore) return;

        if (!res.ok) {
          router.replace("/buyers");
          return;
        }

        const data = (await res.json()) as Buyer;
        if (ignore) return;
        setSelectedBuyer(data);
        setIsModalOpen(true);
      } catch (err) {
        if (!ignore)
          console.error("Failed to fetch buyer from notification", err);
      }
    };
    openBuyerFromUrl();

    return () => {
      ignore = true;
    };
  }, [buyerIdParam, router]);

  const handleViewDetails = (buyer: Buyer) => {
    setSelectedBuyer(buyer);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (buyerIdParam) router.replace("/buyers");
  };

  const handleDeleteBuyer = (id: string) => {
    setBuyers((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <section className=" w-full overflow-x-hidden">
      <header className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-10 pb-6 border-b border-slate-200/70">
        <div className="pointer-events-none absolute -top-4 left-0 right-1/2 h-24 bg-linear-to-r from-purple-500/5 via-slate-500/5 to-transparent blur-2xl" />

        <div className="relative flex flex-col gap-1.5 sm:gap-2 pl-4 min-w-0 flex-1 overflow-hidden">
          <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-linear-to-b from-purple-500/80 via-purple-400/40 to-slate-200" />

          {loading ? (
            <>
              <h1 className="sr-only">{t("title")}</h1>
              <div
                aria-hidden="true"
                className="animate-pulse flex flex-col gap-1.5 sm:gap-2"
              >
                <div className="h-7 sm:h-10 w-48 sm:w-72 rounded-xl bg-linear-to-r from-slate-200/90 via-slate-100 to-slate-200/90" />
                <div className="h-3 sm:h-4 w-36 sm:w-48 rounded-lg bg-slate-100" />
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tighter uppercase bg-linear-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
                {t("title")}
              </h1>
              <p className="min-h-4 flex items-center gap-2 text-slate-500 text-xs sm:text-sm font-bold uppercase tracking-wide tabular-nums">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500/80 shrink-0" />
                <span>
                  {t("active_clients_count", { count: buyers.length })}
                </span>
              </p>
            </>
          )}
        </div>
      </header>

      {loading ? (
        <BuyerListSkeleton label={common("loading")} />
      ) : (
        <BuyerList
          buyers={buyers}
          onViewDetails={handleViewDetails}
          onDelete={handleDeleteBuyer}
        />
      )}

      <BuyerModal
        buyer={selectedBuyer}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}

export default function BuyersPage() {
  return (
    <Suspense fallback={null}>
      <BuyersPageContent />
    </Suspense>
  );
}
