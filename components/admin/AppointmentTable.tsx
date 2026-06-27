"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle, XCircle, Clock } from "lucide-react";

interface Appointment {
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

interface Props {
  agendamentos: Appointment[];
  onStatusChange?: () => void;
}

const statusColors: Record<string, string> = {
  confirmado: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  cancelado: "bg-red-500/10 text-red-400 border-red-500/20",
  concluido: "bg-green-500/10 text-green-400 border-green-500/20",
};

const statusLabels: Record<string, string> = {
  confirmado: "Confirmado",
  cancelado: "Cancelado",
  concluido: "Concluído",
};

export function AppointmentTable({ agendamentos, onStatusChange }: Props) {
  const [loading, setLoading] = useState<number | null>(null);

  async function updateStatus(id: number, status: string) {
    setLoading(id);
    try {
      const res = await fetch(`/api/admin/agendamentos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Status atualizado para ${statusLabels[status]}`);
      onStatusChange?.();
    } catch {
      toast.error("Erro ao atualizar status");
    } finally {
      setLoading(null);
    }
  }

  if (agendamentos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Nenhum agendamento encontrado.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-[#2A2A2A] hover:bg-transparent">
            <TableHead className="text-gray-400">Horário</TableHead>
            <TableHead className="text-gray-400">Cliente</TableHead>
            <TableHead className="text-gray-400">Telefone</TableHead>
            <TableHead className="text-gray-400">Serviço</TableHead>
            <TableHead className="text-gray-400">Barbeiro</TableHead>
            <TableHead className="text-gray-400">Status</TableHead>
            <TableHead className="text-gray-400 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {agendamentos.map((a) => (
            <TableRow
              key={a.id}
              className="border-[#2A2A2A] hover:bg-[#2A2A2A]/40"
            >
              <TableCell className="font-medium text-white">
                {String(a.start_time).slice(0, 5)}
              </TableCell>
              <TableCell className="text-white">{a.client_name}</TableCell>
              <TableCell className="text-gray-400">{a.client_phone}</TableCell>
              <TableCell className="text-gray-300">{a.service_name}</TableCell>
              <TableCell className="text-gray-300">
                {a.barbeiro_name ?? "—"}
              </TableCell>
              <TableCell>
                <Badge
                  className={`border text-xs ${statusColors[a.status] ?? ""}`}
                  variant="outline"
                >
                  {statusLabels[a.status] ?? a.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                {a.status === "confirmado" && (
                  <div className="flex justify-end gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-green-400 hover:text-green-300 hover:bg-green-500/10"
                      disabled={loading === a.id}
                      onClick={() => updateStatus(a.id, "concluido")}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      disabled={loading === a.id}
                      onClick={() => updateStatus(a.id, "cancelado")}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {a.status === "cancelado" && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 px-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                    disabled={loading === a.id}
                    onClick={() => updateStatus(a.id, "confirmado")}
                  >
                    <Clock className="h-4 w-4" />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
