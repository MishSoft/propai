"use client";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import type React from "react";
import { useRef, useState } from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import { HiOutlineMapPin } from "react-icons/hi2";
import { MdArrowRightAlt } from "react-icons/md";
import { ConfirmDialog } from "@/app/components/feedback/ConfirmDialog";
import { useToast } from "@/app/components/feedback/ToastProvider";
import { type ListingType, useUiStore } from "@/store/useUiStore";
import ListingCardMedia from "./ListingCardMedia";
import ListingCardStats from "./ListingCardStats";

interface ListingItemProps {
  item: ListingType;
  isPublic?: boolean;
  onDeleted?: (id: string) => void;
}

export default function ListingItem({
  item,
  isPublic = false,
  onDeleted,
}: ListingItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const deleteInFlightRef = useRef(false);
  const openDetails = useUiStore((state) => state.openDetailsModal);
  const router = useRouter();
  const { data: session } = useSession();
  const toast = useToast();
  const t = useTranslations("Listings");
  const common = useTranslations("Common");

  const userId = session?.user?.id;
  const userRole = session?.user?.role;
  const isOwnerOrAdmin = userId === item.authorId || userRole === "Admin";

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (deleteInFlightRef.current || isPublic || !isOwnerOrAdmin) return;
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deleteInFlightRef.current || isPublic || !isOwnerOrAdmin) return;

    deleteInFlightRef.current = true;
    setIsDeleting(true);
    let deleted = false;
    try {
      const res = await fetch(`/api/listings/${item.id}`, { method: "DELETE" });
      if (res.ok) {
        deleted = true;
        onDeleted?.(item.id);
        toast.success(t("delete_success"));
      } else {
        const errorData = await res.json();
        toast.error(
          t("delete_error", { error: errorData.error || res.statusText }),
        );
      }
    } catch (error) {
      console.error("Listing deletion failed:", error);
      toast.error(common("network_error"));
    } finally {
      deleteInFlightRef.current = false;
      if (!deleted) {
        setIsDeleting(false);
        setIsDeleteDialogOpen(false);
      }
    }
  };

  return (
    <>
      <article
        className={`group w-full glass-card overflow-hidden rounded-2xl border border-slate-200/80 hover:border-purple-200/90 hover:-translate-y-0.5 transition-all duration-300 ease-out flex flex-col bg-linear-to-b from-white to-slate-50/40 shadow-xs hover:shadow-md ${
          isDeleting ? "opacity-50 grayscale pointer-events-none" : ""
        }`}
      >
        <ListingCardMedia
          category={item.category}
          images={item.images}
          street={item.street}
          onDelete={handleDelete}
          isDeleting={isDeleting}
          showDelete={!isPublic && isOwnerOrAdmin}
        />

        <div className="p-4 sm:p-6 flex flex-col flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 min-w-0">
            <h2 className="min-w-0 truncate text-xl sm:text-2xl font-black text-slate-900 tracking-tighter tabular-nums">
              ${item.price.toLocaleString()}
            </h2>
            <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 bg-emerald-50/90 text-emerald-700 rounded-full border border-emerald-200/70 ring-1 ring-emerald-200/40">
              <FaArrowTrendUp size={10} className="text-emerald-600" />
              <span className="text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                {t("market_value")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-500 mb-6 min-w-0">
            <HiOutlineMapPin size={18} className="text-purple-600 shrink-0" />
            <p
              className="min-w-0 text-sm font-bold text-slate-600 truncate tracking-tight"
              title={`${item.street}, ${item.city}`}
            >
              {item.street}, {item.city}
            </p>
          </div>

          <ListingCardStats
            beds={item.beds}
            baths={item.baths}
            sqft={item.sqft}
          />

          <button
            type="button"
            disabled={isDeleting}
            onClick={() => {
              if (isPublic) {
                router.push(`/listings/${item.id}`);
              } else {
                openDetails(item);
              }
            }}
            className="mt-auto flex items-center justify-center gap-3 w-full py-4 bg-linear-to-b from-purple-600 to-purple-700 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 cursor-pointer group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span>
              {isDeleting ? common("deleting") : t("view_full_details")}
            </span>
            <MdArrowRightAlt
              size={22}
              className="group-hover/btn:translate-x-1 transition-transform duration-200"
            />
          </button>
        </div>
      </article>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title={common("confirm_delete")}
        description={`${item.street}, ${item.city}`}
        variant="destructive"
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </>
  );
}
