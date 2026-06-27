"use client";

import { useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ServiceCard } from "./ServiceCard";
import { BarberCard } from "./BarberCard";
import { TimeSlotPicker } from "./TimeSlotPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { CheckCircle, ChevronLeft } from "lucide-react";
import { useEffect } from "react";

interface Servico {
  id: number;
  name: string;
  description?: string | null;
  durationMinutes: number;
  price: number;
}

interface Barbeiro {
  id: number;
  name: string;
  photoUrl?: string | null;
}

interface Props {
  slug: string;
  servicos: Servico[];
  barbeiros: Barbeiro[];
}

type Step = 1 | 2 | 3 | 4;

export function BookingFlow({ slug, servicos, barbeiros }: Props) {
  const [step, setStep] = useState<Step>(1);
  const [selectedServico, setSelectedServico] = useState<Servico | null>(null);
  const [selectedBarbeiroId, setSelectedBarbeiroId] = useState<number | "any" | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdAppointment, setCreatedAppointment] = useState<any>(null);

  useEffect(() => {
    if (!selectedServico || !selectedDate) return;
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const barbeiroId =
      selectedBarbeiroId === "any" || selectedBarbeiroId === null
        ? undefined
        : selectedBarbeiroId;

    setSlotsLoading(true);
    setSelectedSlot(null);

    const params = new URLSearchParams({
      date: dateStr,
      servicoId: String(selectedServico.id),
      ...(barbeiroId ? { barbeiroId: String(barbeiroId) } : {}),
    });

    fetch(`/api/public/${slug}/slots?${params}`)
      .then((r) => r.json())
      .then((data) => setSlots(data.slots ?? []))
      .catch(() => setSlots([]))
      .finally(() => setSlotsLoading(false));
  }, [selectedServico, selectedDate, selectedBarbeiroId, slug]);

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedServico || !selectedDate || !selectedSlot) return;
    setSubmitting(true);

    try {
      const barbeiroId =
        selectedBarbeiroId === "any" || selectedBarbeiroId === null
          ? null
          : selectedBarbeiroId;

      const res = await fetch(`/api/public/${slug}/agendamentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          servicoId: selectedServico.id,
          barbeiroId,
          clientName,
          clientPhone,
          date: format(selectedDate, "yyyy-MM-dd"),
          startTime: selectedSlot,
        }),
      });

      if (res.status === 409) {
        toast.error("Horário já foi reservado. Escolha outro horário.");
        setStep(3);
        return;
      }

      if (!res.ok) throw new Error();

      const data = await res.json();
      setCreatedAppointment(data);
      setSuccess(true);
    } catch {
      toast.error("Erro ao criar agendamento. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="text-center py-10 space-y-4">
        <div className="flex justify-center">
          <CheckCircle className="h-16 w-16 text-green-400" />
        </div>
        <h2 className="font-heading text-2xl text-white">Agendado!</h2>
        <p className="text-gray-400">
          {selectedServico?.name} com{" "}
          {selectedBarbeiroId === "any"
            ? "qualquer barbeiro"
            : barbeiros.find((b) => b.id === selectedBarbeiroId)?.name ?? "barbeiro"}
        </p>
        <p className="text-[#D4A843] font-medium">
          {selectedDate && format(selectedDate, "dd/MM/yyyy", { locale: ptBR })} às{" "}
          {selectedSlot}
        </p>
        <p className="text-sm text-gray-500">
          Confirmaremos pelo telefone <strong>{clientPhone}</strong>
        </p>
        <Button
          onClick={() => {
            setStep(1);
            setSelectedServico(null);
            setSelectedBarbeiroId(null);
            setSelectedDate(undefined);
            setSelectedSlot(null);
            setClientName("");
            setClientPhone("");
            setSuccess(false);
          }}
          className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
        >
          Novo agendamento
        </Button>
      </div>
    );
  }

  const steps = ["Serviço", "Barbeiro", "Data & Horário", "Confirmação"];

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div
              className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                step > i + 1
                  ? "bg-[#D4A843] text-[#0A0A0A]"
                  : step === i + 1
                  ? "bg-[#D4A843]/20 text-[#D4A843] border border-[#D4A843]"
                  : "bg-[#2A2A2A] text-gray-500"
              }`}
            >
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs hidden sm:block ${
                step === i + 1 ? "text-white" : "text-gray-600"
              }`}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`h-px flex-1 ${
                  step > i + 1 ? "bg-[#D4A843]" : "bg-[#2A2A2A]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1 — Serviço */}
      {step === 1 && (
        <div className="space-y-3">
          <h2 className="font-heading text-xl text-white">Escolha o serviço</h2>
          {servicos.map((s) => (
            <ServiceCard
              key={s.id}
              {...s}
              selected={selectedServico?.id === s.id}
              onClick={() => setSelectedServico(s)}
            />
          ))}
          <Button
            disabled={!selectedServico}
            onClick={() => setStep(2)}
            className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
          >
            Continuar
          </Button>
        </div>
      )}

      {/* Step 2 — Barbeiro */}
      {step === 2 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl text-white">Escolha o barbeiro</h2>
          </div>
          <BarberCard
            id="any"
            name="Qualquer barbeiro disponível"
            selected={selectedBarbeiroId === "any"}
            onClick={() => setSelectedBarbeiroId("any")}
          />
          {barbeiros.map((b) => (
            <BarberCard
              key={b.id}
              id={b.id}
              name={b.name}
              photoUrl={b.photoUrl}
              selected={selectedBarbeiroId === b.id}
              onClick={() => setSelectedBarbeiroId(b.id)}
            />
          ))}
          <Button
            disabled={selectedBarbeiroId === null}
            onClick={() => setStep(3)}
            className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
          >
            Continuar
          </Button>
        </div>
      )}

      {/* Step 3 — Data & Horário */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(2)} className="text-gray-400 hover:text-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl text-white">Escolha a data e horário</h2>
          </div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            disabled={{ before: new Date() }}
            locale={ptBR}
            className="rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] text-white mx-auto"
          />
          {selectedDate && (
            <div>
              <p className="text-sm text-gray-400 mb-2">
                Horários disponíveis para{" "}
                {format(selectedDate, "dd/MM/yyyy", { locale: ptBR })}:
              </p>
              <TimeSlotPicker
                slots={slots}
                selected={selectedSlot ?? undefined}
                onSelect={setSelectedSlot}
                loading={slotsLoading}
              />
            </div>
          )}
          <Button
            disabled={!selectedDate || !selectedSlot}
            onClick={() => setStep(4)}
            className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
          >
            Continuar
          </Button>
        </div>
      )}

      {/* Step 4 — Confirmação */}
      {step === 4 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(3)} className="text-gray-400 hover:text-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl text-white">Confirme seus dados</h2>
          </div>

          {/* Resumo */}
          <div className="rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Serviço</span>
              <span className="text-white">{selectedServico?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Barbeiro</span>
              <span className="text-white">
                {selectedBarbeiroId === "any"
                  ? "Qualquer disponível"
                  : barbeiros.find((b) => b.id === selectedBarbeiroId)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Data</span>
              <span className="text-white">
                {selectedDate &&
                  format(selectedDate, "dd/MM/yyyy", { locale: ptBR })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Horário</span>
              <span className="text-white">{selectedSlot}</span>
            </div>
            <div className="flex justify-between border-t border-[#2A2A2A] pt-2">
              <span className="text-gray-400">Valor</span>
              <span className="text-[#D4A843] font-semibold">
                R$ {Number(selectedServico?.price).toFixed(2)}
              </span>
            </div>
          </div>

          <form onSubmit={handleConfirm} className="space-y-3">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Seu nome *</label>
              <Input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Nome completo"
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Telefone *</label>
              <Input
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="(67) 99999-9999"
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={submitting || !clientName || !clientPhone}
              className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
            >
              {submitting ? "Confirmando..." : "Confirmar agendamento"}
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
