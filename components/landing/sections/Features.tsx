import {
  CalendarDays,
  Users,
  Scissors,
  Clock,
  BarChart3,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Agenda online 24h",
    description:
      "Clientes agendam a qualquer hora sem precisar ligar ou mandar mensagem.",
  },
  {
    icon: Users,
    title: "Multi-barbeiros",
    description:
      "Gerencie vários profissionais, cada um com sua agenda independente.",
  },
  {
    icon: Scissors,
    title: "Catálogo de serviços",
    description:
      "Cadastre todos os serviços com duração e preço. Visível para os clientes.",
  },
  {
    icon: Clock,
    title: "Horários flexíveis",
    description:
      "Configure os horários de funcionamento e bloqueie datas específicas.",
  },
  {
    icon: BarChart3,
    title: "Painel de controle",
    description:
      "Veja o resumo do dia, gerencie agendamentos e acompanhe métricas.",
  },
  {
    icon: Smartphone,
    title: "100% mobile-first",
    description:
      "Funciona perfeitamente no celular, sem instalar nada. Cliente abre e agenda.",
  },
];

export function Features() {
  return (
    <section className="py-20 px-4 bg-[#1A1A1A]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-heading text-4xl font-bold text-white">
            Tudo que sua barbearia precisa
          </h2>
          <p className="text-gray-400 mt-2">
            Sem burocracia. Sem app pra baixar. Só resultado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="p-6 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#D4A843]/30 transition-colors group"
              >
                <div className="h-10 w-10 rounded-lg bg-[#D4A843]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4A843]/20 transition-colors">
                  <Icon className="h-5 w-5 text-[#D4A843]" />
                </div>
                <h3 className="font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
