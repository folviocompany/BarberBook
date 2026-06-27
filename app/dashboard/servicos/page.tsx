"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { Plus, Pencil, PowerOff, Power, Clock } from "lucide-react";

interface Servico {
  id: number;
  name: string;
  description: string | null;
  duration_minutes: number;
  price: number;
  active: boolean;
}

export default function ServicosPage() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Servico | undefined>();

  async function fetchServicos() {
    try {
      const res = await fetch("/api/admin/servicos");
      const data = await res.json();
      setServicos(data.servicos ?? []);
    } catch {
      toast.error("Erro ao carregar serviços");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchServicos(); }, []);

  async function toggleActive(s: Servico) {
    try {
      const res = await fetch(`/api/admin/servicos/${s.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !s.active }),
      });
      if (!res.ok) throw new Error();
      toast.success(s.active ? "Serviço desativado" : "Serviço ativado");
      fetchServicos();
    } catch {
      toast.error("Erro ao atualizar serviço");
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Serviços</h1>
          <p className="text-gray-400 text-sm mt-1">Gerencie o catálogo de serviços</p>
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
            <div key={i} className="h-20 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse" />
          ))}
        </div>
      ) : servicos.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Nenhum serviço cadastrado ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {servicos.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-4 p-4 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]"
            >
              <div className="flex-1">
                <p className="text-white font-medium">{s.name}</p>
                {s.description && (
                  <p className="text-xs text-gray-500 mt-0.5">{s.description}</p>
                )}
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    {s.duration_minutes} min
                  </span>
                  <span className="text-xs text-[#D4A843] font-medium">
                    R$ {Number(s.price).toFixed(2)}
                  </span>
                </div>
              </div>
              <Badge
                variant="outline"
                className={
                  s.active
                    ? "border-green-500/30 text-green-400 bg-green-500/10"
                    : "border-gray-600 text-gray-500 bg-gray-500/10"
                }
              >
                {s.active ? "Ativo" : "Inativo"}
              </Badge>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                  onClick={() => { setEditTarget(s); setFormOpen(true); }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                  onClick={() => toggleActive(s)}
                >
                  {s.active ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ServiceForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={fetchServicos}
        initial={editTarget}
      />
    </div>
  );
}
