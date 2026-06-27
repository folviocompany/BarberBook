import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const benefits = [
  "Agendamentos ilimitados",
  "Barbeiros ilimitados",
  "Serviços ilimitados",
  "Painel administrativo completo",
  "Link público exclusivo",
  "Bloqueios de agenda",
  "Acesso 24h pelo celular",
  "Suporte por WhatsApp",
];

export function Pricing() {
  return (
    <section className="py-20 px-4 bg-[#0A0A0A]">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="font-heading text-4xl font-bold text-white mb-2">
          Preço simples
        </h2>
        <p className="text-gray-400 mb-10">Sem taxa por agendamento. Sem surpresa.</p>

        <div className="rounded-2xl border border-[#D4A843]/30 bg-[#1A1A1A] p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A843] to-transparent" />

          <div className="mb-6">
            <span className="text-5xl font-heading font-bold text-white">
              R$99
            </span>
            <span className="text-gray-400">/mês</span>
          </div>

          <ul className="space-y-3 text-left mb-8">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-gray-300">
                <Check className="h-4 w-4 text-[#D4A843] flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          <Button
            render={<Link href="/cadastro" />}
            size="lg"
            className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold text-base"
          >
            Começar agora
          </Button>
          <p className="text-xs text-gray-600 mt-3">
            Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}
