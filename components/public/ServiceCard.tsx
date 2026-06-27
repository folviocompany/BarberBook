import { Clock, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  id: number;
  name: string;
  description?: string | null;
  durationMinutes: number;
  price: number;
  selected?: boolean;
  onClick?: () => void;
}

export function ServiceCard({
  name,
  description,
  durationMinutes,
  price,
  selected,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-lg border transition-all",
        selected
          ? "border-[#D4A843] bg-[#D4A843]/5"
          : "border-[#2A2A2A] bg-[#1A1A1A] hover:border-[#D4A843]/50"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="font-medium text-white">{name}</p>
          {description && (
            <p className="text-sm text-gray-500 mt-0.5">{description}</p>
          )}
        </div>
        <span className="text-[#D4A843] font-semibold text-sm whitespace-nowrap">
          R$ {Number(price).toFixed(2)}
        </span>
      </div>
      <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
        <Clock className="h-3 w-3" />
        <span>{durationMinutes} min</span>
      </div>
    </button>
  );
}
