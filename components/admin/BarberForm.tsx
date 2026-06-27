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

interface Barbeiro {
  id?: number;
  name: string;
  photo_url?: string | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  initial?: Barbeiro;
}

export function BarberForm({ open, onClose, onSaved, initial }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photo_url ?? "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);

    try {
      const isEdit = !!initial?.id;
      const url = isEdit ? `/api/admin/barbeiros/${initial!.id}` : "/api/admin/barbeiros";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), photoUrl: photoUrl || null }),
      });

      if (!res.ok) throw new Error();
      toast.success(isEdit ? "Barbeiro atualizado!" : "Barbeiro adicionado!");
      onSaved();
      onClose();
    } catch {
      toast.error("Erro ao salvar barbeiro");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
        <DialogHeader>
          <DialogTitle className="font-heading text-white">
            {initial?.id ? "Editar Barbeiro" : "Novo Barbeiro"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nome *</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do barbeiro"
              className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              URL da foto (opcional)
            </label>
            <Input
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://..."
              className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
            />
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
