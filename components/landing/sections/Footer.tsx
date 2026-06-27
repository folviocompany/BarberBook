import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 px-4 bg-[#0A0A0A] border-t border-[#2A2A2A]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Scissors className="h-4 w-4 text-[#D4A843]" />
          <span className="font-heading text-white font-semibold">BarberBook</span>
        </div>
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} BarberBook. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
