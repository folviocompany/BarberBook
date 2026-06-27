"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppointmentTable } from "@/components/admin/AppointmentTable";
import { CalendarDays, CheckCircle, XCircle, Clock } from "lucide-react";

interface DashboardData {
  hoje: {
    total: number;
    confirmados: number;
    cancelados: number;
    concluidos: number;
  };
  proximosAgendamentos: Array<{
    id: number;
    clientName: string;
    serviceName: string;
    barbeiroName: string | null;
    startTime: string;
    status: string;
  }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const res = await fetch("/api/admin/dashboard");
      if (!res.ok) throw new Error();
      const json = await res.json();
      setData(json);
    } catch {
      toast.error("Erro ao carregar dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  const metrics = data
    ? [
        { label: "Total hoje", value: data.hoje.total, icon: CalendarDays, color: "text-white" },
        { label: "Confirmados", value: data.hoje.confirmados, icon: Clock, color: "text-blue-400" },
        { label: "Concluídos", value: data.hoje.concluidos, icon: CheckCircle, color: "text-green-400" },
        { label: "Cancelados", value: data.hoje.cancelados, icon: XCircle, color: "text-red-400" },
      ]
    : [];

  // Adapt proximosAgendamentos to table format
  const tableData = data?.proximosAgendamentos.map((a) => ({
    id: a.id,
    client_name: a.clientName,
    client_phone: "",
    date: "",
    start_time: a.startTime,
    end_time: "",
    status: a.status,
    service_name: a.serviceName,
    barbeiro_name: a.barbeiroName,
  })) ?? [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Resumo do dia de hoje</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse"
              />
            ))
          : metrics.map((m) => {
              const Icon = m.icon;
              return (
                <Card
                  key={m.label}
                  className="bg-[#1A1A1A] border-[#2A2A2A]"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-400">{m.label}</span>
                      <Icon className={`h-4 w-4 ${m.color}`} />
                    </div>
                    <p className={`text-3xl font-bold ${m.color}`}>{m.value}</p>
                  </CardContent>
                </Card>
              );
            })}
      </div>

      {/* Upcoming appointments */}
      <div>
        <h2 className="font-heading text-lg font-semibold text-white mb-4">
          Próximos agendamentos
        </h2>
        {loading ? (
          <div className="h-40 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse" />
        ) : (
          <AppointmentTable agendamentos={tableData} onStatusChange={fetchData} />
        )}
      </div>
    </div>
  );
}
