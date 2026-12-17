import Link from "next/link";
import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FaLock } from "react-icons/fa";

type QuickActionItemType = {
  icon: IconType;
  className: string;
  handleClick?: () => void;
  translateKeyword: string;
  translateWord: string;
  link?: string;
  accessibility: boolean;
};

const QuickActionItem = ({
  className,
  handleClick,
  translateKeyword,
  translateWord,
  icon: Icon,
  link,
  accessibility,
}: QuickActionItemType) => {
  const t = useTranslations(translateKeyword);
  return accessibility ? (
    <Link
      onClick={handleClick}
      href={`/${link}`}
      className="p-3 flex cursor-pointer w-full items-center gap-4 rounded-full border border-gray-200/60 transition-all hover:scale-[1.02] cursor-default xl:max-w-sm bg-white/90 "
    >
      <div
        className={`w-12 h-12  rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all duration-300 ${className}`}
      >
        <Icon className="text-white" size={18} />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-md font-bold text-slate-900 tracking-tighter uppercase">
          {t(translateWord)}
        </h2>
      </div>
    </Link>
  ) : (
    <div className="relative p-3 flex cursor-not-allowed w-full items-center  gap-4 rounded-full border border-gray-200/60 transition-all  xl:max-w-sm bg-gray-100 ">
      <div
        className={`w-12 h-12  rounded-full flex items-center justify-center  transition-all duration-300 ${className} bg-gray-900`}
      >
        <Icon className="text-white" size={18} />
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <h2 className="text-md font-bold text-slate-900 tracking-tighter uppercase">
          {t(translateWord)}
        </h2>
      </div>
      <span className="mr-3">
        <FaLock size={12} />
      </span>
    </div>
  );
};

export default QuickActionItem;
