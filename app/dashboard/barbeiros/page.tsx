"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarberForm } from "@/components/admin/BarberForm";
import { Plus, User, Pencil, PowerOff, Power } from "lucide-react";

interface Barbeiro {
  id: number;
  name: string;
  photo_url: string | null;
  active: boolean;
}

export default function BarbeirosPage() {
  const [barbeiros, setBarbeiros] = useState<Barbeiro[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Barbeiro | undefined>();

  async function fetchBarbeiros() {
    try {
      const res = await fetch("/api/admin/barbeiros");
      const data = await res.json();
      setBarbeiros(data.barbeiros ?? []);
    } catch {
      toast.error("Erro ao carregar barbeiros");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchBarbeiros(); }, []);

  async function toggleActive(b: Barbeiro) {
    try {
      const res = await fetch(`/api/admin/barbeiros/${b.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !b.active }),
      });
      if (!res.ok) throw new Error();
      toast.success(b.active ? "Barbeiro desativado" : "Barbeiro ativado");
      fetchBarbeiros();
    } catch {
      toast.error("Erro ao atualizar barbeiro");
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Barbeiros</h1>
          <p className="text-gray-400 text-sm mt-1">
            Gerencie sua equipe
          </p>
        </div>
        <Button
          onClick={() => { setEditTarget(undefined); setFormOpen(true); }}
          className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse" />
          ))}
        </div>
      ) : barbeiros.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Nenhum barbeiro cadastrado ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {barbeiros.map((b) => (
            <div
              key={b.id}
              className="flex items-center gap-4 p-4 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]"
            >
              <div className="h-10 w-10 rounded-full bg-[#2A2A2A] flex items-center justify-center flex-shrink-0 overflow-hidden">
                {b.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.photo_url} alt={b.name} className="h-full w-full object-cover" />
                ) : (
                  <User className="h-5 w-5 text-gray-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{b.name}</p>
              </div>
              <Badge
                variant="outline"
                className={
                  b.active
                    ? "border-green-500/30 text-green-400 bg-green-500/10"
                    : "border-gray-600 text-gray-500 bg-gray-500/10"
                }
              >
                {b.active ? "Ativo" : "Inativo"}
              </Badge>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                  onClick={() => { setEditTarget(b); setFormOpen(true); }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                  onClick={() => toggleActive(b)}
                >
                  {b.active ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <BarberForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={fetchBarbeiros}
        initial={editTarget}
      />
    </div>
  );
}
