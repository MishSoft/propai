"use client";
import React, { useEffect, useState } from "react";
import type { Buyer } from "@/types/buyer";
import { BuyerList } from "../BuyerList/BuyerList";
import { BuyerModal } from "../BuyerModal/BuyerModal";

export default function BuyerInfo() {
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuyers = async () => {
      try {
        const res = await fetch("/api/buyers");
        const data = await res.json();
        setBuyers(data as Buyer[]);
      } catch (error) {
        console.error("Error fetching buyers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBuyers();
  }, []);

  const handleDeleteBuyer = (id: string) => {
    setBuyers((prev) => prev.filter((b) => b.id !== id));
  };

  const handleViewDetails = (buyer: Buyer) => {
    setSelectedBuyer(buyer);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedBuyer(null), 300);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-100">
        <div className="relative flex items-center justify-center h-10 w-10">
          <span className="absolute inset-0 rounded-full border-2 border-purple-500/20" />
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-transparent border-t-purple-600 border-r-purple-500/50" />
        </div>
      </div>
    );
  }

  return (
    <section className="w-full">
      <BuyerList
        buyers={buyers}
        onViewDetails={handleViewDetails}
        onDelete={handleDeleteBuyer}
      />

      <BuyerModal
        buyer={selectedBuyer}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
