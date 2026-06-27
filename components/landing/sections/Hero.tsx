import Link from "next/link";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Subtle gold glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#D4A843_0%,_transparent_60%)] opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Scissors className="h-6 w-6 text-[#D4A843]" />
          <span className="text-[#D4A843] text-sm font-medium tracking-widest uppercase">
            BarberBook
          </span>
        </div>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight">
          Agendamento online
          <br />
          <span className="text-[#D4A843]">para barbearias</span>
        </h1>

        <p className="text-gray-400 text-lg sm:text-xl max-w-xl mx-auto">
          Seus clientes agendam 24h por dia, sem ligação, sem confusão. Você
          gerencia tudo pelo painel.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Button
            render={<Link href="/cadastro" />}
            size="lg"
            className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold text-base px-8"
          >
            Começar grátis
          </Button>
          <Button
            render={<Link href="/login" />}
            size="lg"
            variant="outline"
            className="border-[#2A2A2A] text-gray-300 hover:bg-[#1A1A1A] hover:text-white text-base px-8"
          >
            Entrar
          </Button>
        </div>

        <p className="text-xs text-gray-600 pt-2">
          R$99/mês · Cancele quando quiser
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#D4A843]/50 mx-auto" />
      </div>
    </section>
  );
}
