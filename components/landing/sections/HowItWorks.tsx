const steps = [
  {
    number: "01",
    title: "Cadastre sua barbearia",
    description:
      "Crie sua conta em minutos. Adicione seus barbeiros, serviços e defina os horários de funcionamento.",
  },
  {
    number: "02",
    title: "Compartilhe seu link",
    description:
      "Você recebe um link único (barberbook.app/sua-barbearia) para compartilhar no WhatsApp e redes sociais.",
  },
  {
    number: "03",
    title: "Receba agendamentos",
    description:
      "Clientes agendam direto pelo celular, 24h por dia. Você acompanha tudo no painel em tempo real.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-[#0A0A0A]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-heading text-4xl font-bold text-white">
            Como funciona
          </h2>
          <p className="text-gray-400 mt-2">Simples, rápido e sem complicação</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="text-5xl font-heading font-bold text-[#D4A843]/20 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
