"use client";

import { cn } from "@/lib/utils";

interface Props {
  slots: string[];
  selected?: string;
  onSelect: (slot: string) => void;
  loading?: boolean;
}

export function TimeSlotPicker({ slots, selected, onSelect, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded-lg bg-[#2A2A2A] animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <p className="text-gray-500 text-sm text-center py-4">
        Nenhum horário disponível neste dia.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {slots.map((slot) => (
        <button
          key={slot}
          type="button"
          onClick={() => onSelect(slot)}
          className={cn(
            "h-10 rounded-lg text-sm font-medium transition-all",
            selected === slot
              ? "bg-[#D4A843] text-[#0A0A0A]"
              : "bg-[#1A1A1A] border border-[#2A2A2A] text-white hover:border-[#D4A843]/50"
          )}
        >
          {slot}
        </button>
      ))}
    </div>
  );
}
