"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const DAY_NAMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

interface HorarioItem {
  id: number;
  day_of_week: number;
  open_time: string | null;
  close_time: string | null;
  is_closed: boolean;
}

interface Props {
  initialHorarios: HorarioItem[];
}

export function HoursForm({ initialHorarios }: Props) {
  const [horarios, setHorarios] = useState<HorarioItem[]>(
    [...initialHorarios].sort((a, b) => a.day_of_week - b.day_of_week)
  );
  const [loading, setLoading] = useState(false);

  function updateDay(
    dayOfWeek: number,
    field: keyof HorarioItem,
    value: string | boolean | null
  ) {
    setHorarios((prev) =>
      prev.map((h) =>
        h.day_of_week === dayOfWeek ? { ...h, [field]: value } : h
      )
    );
  }

  async function handleSave() {
    setLoading(true);
    try {
      const body = horarios.map((h) => ({
        dayOfWeek: h.day_of_week,
        openTime: h.is_closed ? null : h.open_time,
        closeTime: h.is_closed ? null : h.close_time,
        isClosed: h.is_closed,
      }));

      const res = await fetch("/api/admin/horarios", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error();
      toast.success("Horários salvos com sucesso!");
    } catch {
      toast.error("Erro ao salvar horários");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      {horarios.map((h) => (
        <div
          key={h.day_of_week}
          className="flex items-center gap-4 p-4 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]"
        >
          <span className="w-20 text-sm font-medium text-white">
            {DAY_NAMES[h.day_of_week]}
          </span>

          <Switch
            checked={!h.is_closed}
            onCheckedChange={(v) => updateDay(h.day_of_week, "is_closed", !v)}
            className="data-[state=checked]:bg-[#D4A843]"
          />

          {!h.is_closed ? (
            <div className="flex items-center gap-2 flex-1">
              <Input
                type="time"
                value={h.open_time ?? ""}
                onChange={(e) =>
                  updateDay(h.day_of_week, "open_time", e.target.value)
                }
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white w-32"
              />
              <span className="text-gray-500 text-sm">até</span>
              <Input
                type="time"
                value={h.close_time ?? ""}
                onChange={(e) =>
                  updateDay(h.day_of_week, "close_time", e.target.value)
                }
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white w-32"
              />
            </div>
          ) : (
            <span className="text-gray-500 text-sm flex-1">Fechado</span>
          )}
        </div>
      ))}

      <div className="pt-2">
        <Button
          onClick={handleSave}
          disabled={loading}
          className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
        >
          {loading ? "Salvando..." : "Salvar horários"}
        </Button>
      </div>
    </div>
  );
}
