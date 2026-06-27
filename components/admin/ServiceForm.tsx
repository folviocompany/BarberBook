"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Servico {
  id?: number;
  name: string;
  description?: string | null;
  duration_minutes: number;
  price: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  initial?: Servico;
}

export function ServiceForm({ open, onClose, onSaved, initial }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [duration, setDuration] = useState(String(initial?.duration_minutes ?? 30));
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !price) return;
    setLoading(true);

    try {
      const isEdit = !!initial?.id;
      const url = isEdit ? `/api/admin/servicos/${initial!.id}` : "/api/admin/servicos";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description || null,
          durationMinutes: Number(duration),
          price: Number(price),
        }),
      });

      if (!res.ok) throw new Error();
      toast.success(isEdit ? "Serviço atualizado!" : "Serviço adicionado!");
      onSaved();
      onClose();
    } catch {
      toast.error("Erro ao salvar serviço");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
        <DialogHeader>
          <DialogTitle className="font-heading text-white">
            {initial?.id ? "Editar Serviço" : "Novo Serviço"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nome *</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Corte + Barba"
              className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Descrição</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição opcional"
              className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Duração (min) *
              </label>
              <Input
                type="number"
                min={5}
                step={5}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Preço (R$) *
              </label>
              <Input
                type="number"
                min={0}
                step={0.01}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
            >
              {loading ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
