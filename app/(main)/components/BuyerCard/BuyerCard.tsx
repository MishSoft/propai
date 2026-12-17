"use client";

import { useTranslations } from "next-intl";
import type React from "react";
import { useRef, useState } from "react";
import {
  IoBusinessOutline,
  IoCallOutline,
  IoLocationOutline,
  IoPricetagOutline,
} from "react-icons/io5";
import { ConfirmDialog } from "@/app/components/feedback/ConfirmDialog";
import { useToast } from "@/app/components/feedback/ToastProvider";
import type { Buyer } from "@/types/buyer";

interface BuyerCardProps {
  buyer: Buyer;
  onViewDetails: (buyer: Buyer) => void;
  onDelete?: (id: string) => void;
}

export const BuyerCard: React.FC<BuyerCardProps> = ({
  buyer,
  onViewDetails,
  onDelete,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const deleteInFlightRef = useRef(false);
  const t = useTranslations("Buyers");
  const common = useTranslations("Common");
  const toast = useToast();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (deleteInFlightRef.current || isDeleting) return;
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deleteInFlightRef.current) return;

    deleteInFlightRef.current = true;
    setIsDeleting(true);
    let deleted = false;
    try {
      const res = await fetch(`/api/buyers/${buyer.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        deleted = true;
        setIsDeleteDialogOpen(false);
        if (onDelete) onDelete(buyer.id);
        toast.success(t("delete_success"));
      } else {
        const data = await res.json();
        toast.error(data.error || t("delete_error"));
      }
    } catch (err) {
      console.error("Delete error:", err);
      toast.error(common("network_error"));
    } finally {
      deleteInFlightRef.current = false;
      if (!deleted) {
        setIsDeleting(false);
        setIsDeleteDialogOpen(false);
      }
    }
  };

  const isSale = buyer.category === "Sale" || buyer.category === "Buy";

  return (
    <>
      <div
        className={`glass-card flex flex-col justify-between p-4 sm:p-6 rounded-2xl border border-slate-200/80 hover:border-purple-200/90 hover:-translate-y-0.5 transition-all duration-300 ease-out relative overflow-hidden group cursor-default bg-linear-to-b from-white to-slate-50/40 shadow-xs hover:shadow-md ${
          isDeleting ? "opacity-50 grayscale pointer-events-none" : ""
        }`}
      >
        {/* Category Badge */}
        <div
          className={`absolute top-3 right-3 sm:top-4 sm:right-4 text-[10px] font-black px-2.5 py-1.5 rounded-xl uppercase tracking-widest shadow-2xs ${
            isSale
              ? "bg-emerald-50/90 text-emerald-700 border border-emerald-200/70 ring-1 ring-emerald-200/40"
              : "bg-purple-50/90 text-purple-700 border border-purple-200/70 ring-1 ring-purple-200/40"
          }`}
        >
          {isSale ? t("for_sale") : t("for_rent")}
        </div>

        <div className="mb-3 sm:mb-4 pr-20 min-w-0">
          <h3 className="text-base sm:text-xl font-black text-slate-900 mb-1 leading-tight tracking-tighter uppercase wrap-anywhere">
            {buyer.name}
          </h3>

          <div className="flex items-start min-w-0 text-purple-600 font-black text-xs uppercase tracking-wider">
            <IoCallOutline className="mr-1.5 mt-px shrink-0" size={16} />
            <span className="min-w-0 wrap-anywhere tabular-nums">
              {buyer.phone}
            </span>
          </div>
        </div>

        <div className="space-y-2.5 sm:space-y-3.5 text-sm text-slate-500 border-t border-slate-200/70 pt-3 sm:pt-5">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <IoLocationOutline
              className="text-purple-500/80 shrink-0 mt-px h-4 w-4 sm:h-[18px] sm:w-[18px]"
              size={18}
            />
            <span className="min-w-0 font-medium text-slate-600 wrap-anywhere">
              {buyer.location}
            </span>
          </div>
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <IoBusinessOutline
              className="text-slate-400 shrink-0 mt-px h-4 w-4 sm:h-[18px] sm:w-[18px]"
              size={18}
            />
            <span className="min-w-0 font-medium text-slate-600 wrap-anywhere">
              {buyer.propertyType}
            </span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <IoPricetagOutline
              className="text-slate-400 shrink-0 h-4 w-4 sm:h-[18px] sm:w-[18px]"
              size={18}
            />
            <span className="font-black text-slate-900 text-base tracking-tighter tabular-nums wrap-anywhere">
              ${buyer.budget.toLocaleString()}
            </span>
          </div>
        </div>

        {buyer.description && (
          <div className="mt-4 sm:mt-5 p-3 sm:p-4 bg-slate-50/80 rounded-2xl text-[12px] text-slate-600 leading-relaxed font-medium italic border border-slate-200/70">
            <p className="line-clamp-2 wrap-anywhere">"{buyer.description}"</p>
          </div>
        )}

        <div className="flex gap-2.5 sm:gap-3 mt-5 sm:mt-8">
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onViewDetails(buyer)}
            className="flex-[2] min-w-0 min-h-11 cursor-pointer px-2 py-3 sm:py-4 bg-linear-to-b from-purple-600 to-purple-700 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:from-purple-500 hover:to-purple-600 active:scale-[0.98] transition-all duration-200 shadow-xs hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {t("view_details") || "View Details"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 min-w-0 min-h-11 cursor-pointer px-2 py-3 sm:py-4 bg-linear-to-b from-white to-slate-50/60 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:from-rose-50/70 hover:to-rose-50/40 hover:text-rose-600 hover:border-rose-200/80 active:scale-[0.98] transition-all duration-200 border border-slate-200/80 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/60 focus-visible:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isDeleting ? common("saving") : t("delete") || "Delete"}
          </button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title={common("confirm_delete")}
        description={`${buyer.name}, ${buyer.location}`}
        variant="destructive"
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </>
  );
};
