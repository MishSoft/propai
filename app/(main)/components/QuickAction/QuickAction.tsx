"use client";
import { useTranslations } from "next-intl";
import { BsRobot } from "react-icons/bs";
import { FaBuildingUser } from "react-icons/fa6";
import { useUiStore } from "@/store/useUiStore";
import QuickActionItem from "./QuickActionItem";

export default function QuickAction() {
  const { toggleListingModal } = useUiStore();
  const t = useTranslations("Dashboard");

  const handleListingClick = () => {
    toggleListingModal();
  };

  return (
    <section className="flex flex-col w-full justify-center xl:max-w-100 mt-4">
      <h2 className="text-xl text-slate-900 tracking-tighter uppercase font-bold">
        {t("quick_actions")}
      </h2>
      <div className="flex bg-slate-100/10 border border-gray-200/50 p-2 w-full rounded-2xl justify-between gap-3 flex-col md:flex-row xl:flex-col items-center my-4">
        <QuickActionItem
          icon={FaBuildingUser}
          className={"bg-purple-600 shadow-purple-600/30"}
          translateKeyword={"Listings"}
          translateWord={"addNew"}
          link={"listings"}
          handleClick={handleListingClick}
          accessibility={true}
        />
        <QuickActionItem
          icon={BsRobot}
          className={"bg-blue-600 shadow-blue-600/30"}
          translateKeyword={"Dashboard"}
          translateWord={"ai_agent_bio"}
          accessibility={false}
        />
      </div>
    </section>
  );
}
