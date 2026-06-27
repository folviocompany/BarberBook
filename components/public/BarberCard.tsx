import { cn } from "@/lib/utils";
import { User } from "lucide-react";

interface Props {
  id: number | "any";
  name: string;
  photoUrl?: string | null;
  selected?: boolean;
  onClick?: () => void;
}

export function BarberCard({ name, photoUrl, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-4 rounded-lg border transition-all text-left",
        selected
          ? "border-[#D4A843] bg-[#D4A843]/5"
          : "border-[#2A2A2A] bg-[#1A1A1A] hover:border-[#D4A843]/50"
      )}
    >
      <div className="h-10 w-10 rounded-full bg-[#2A2A2A] flex items-center justify-center flex-shrink-0 overflow-hidden">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <User className="h-5 w-5 text-gray-500" />
        )}
      </div>
      <span className="text-white font-medium">{name}</span>
      {selected && (
        <span className="ml-auto text-[#D4A843]">✓</span>
      )}
    </button>
  );
}
