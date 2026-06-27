import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 px-4 bg-[#1A1A1A]">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h2 className="font-heading text-4xl font-bold text-white">
          Pronto para modernizar sua barbearia?
        </h2>
        <p className="text-gray-400 text-lg">
          Comece hoje e deixe de perder clientes por falta de agendamento online.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            render={<Link href="/cadastro" />}
            size="lg"
            className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold text-base px-8"
          >
            Criar minha conta
          </Button>
          <Button
            render={
              <a
                href="https://wa.me/5500000000000?text=Quero+saber+mais+sobre+o+BarberBook"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            size="lg"
            variant="outline"
            className="border-[#2A2A2A] text-gray-300 hover:bg-[#0A0A0A] hover:text-white"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
