"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { AppointmentTable } from "@/components/admin/AppointmentTable";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Agendamento {
  id: number;
  client_name: string;
  client_phone: string;
  date: string;
  start_time: string;
  end_time: string;
  status: string;
  service_name: string;
  barbeiro_name: string | null;
}

export default function AgendamentosPage() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [status, setStatus] = useState("all");
  const [barbeiroId, setBarbeiroId] = useState("all");
  const [barbeiros, setBarbeiros] = useState<{ id: number; name: string }[]>([]);

  async function fetchBarbeiros() {
    try {
      const res = await fetch("/api/admin/barbeiros");
      const data = await res.json();
      setBarbeiros(data.barbeiros ?? []);
    } catch {}
  }

  async function fetchAgendamentos() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ date });
      if (status !== "all") params.set("status", status);
      if (barbeiroId !== "all") params.set("barbeiroId", barbeiroId);

      const res = await fetch(`/api/admin/agendamentos?${params}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setAgendamentos(data.agendamentos ?? []);
    } catch {
      toast.error("Erro ao carregar agendamentos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchBarbeiros(); }, []);
  useEffect(() => { fetchAgendamentos(); }, [date, status, barbeiroId]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Agendamentos</h1>
        <p className="text-gray-400 text-sm mt-1">Gerencie todos os agendamentos</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-[#1A1A1A] border-[#2A2A2A] text-white w-44"
        />
        <Select value={status} onValueChange={(v) => setStatus(v ?? "all")}>
          <SelectTrigger className="bg-[#1A1A1A] border-[#2A2A2A] text-white w-44">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
            <SelectItem value="all">Todos os status</SelectItem>
            <SelectItem value="confirmado">Confirmado</SelectItem>
            <SelectItem value="concluido">Concluído</SelectItem>
            <SelectItem value="cancelado">Cancelado</SelectItem>
          </SelectContent>
        </Select>
        <Select value={barbeiroId} onValueChange={(v) => setBarbeiroId(v ?? "all")}>
          <SelectTrigger className="bg-[#1A1A1A] border-[#2A2A2A] text-white w-48">
            <SelectValue placeholder="Barbeiro" />
          </SelectTrigger>
          <SelectContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
            <SelectItem value="all">Todos os barbeiros</SelectItem>
            {barbeiros.map((b) => (
              <SelectItem key={b.id} value={String(b.id)}>
                {b.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="h-64 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse" />
      ) : (
        <AppointmentTable
          agendamentos={agendamentos}
          onStatusChange={fetchAgendamentos}
        />
      )}
    </div>
  );
}
