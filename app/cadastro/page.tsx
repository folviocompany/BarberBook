"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scissors } from "lucide-react";

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CadastroPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [loading, setLoading] = useState(false);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugEdited) {
      setSlug(toSlug(value));
    }
  }

  function handleSlugChange(value: string) {
    setSlug(value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
    setSlugEdited(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[a-z0-9-]+$/.test(slug)) {
      toast.error("Slug inválido. Use apenas letras minúsculas, números e hífens.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug, ownerEmail: email, password, phone, whatsapp }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Erro ao cadastrar");
        return;
      }

      toast.success("Barbearia criada! Faça login para continuar.");
      router.push("/login");
    } catch {
      toast.error("Erro ao cadastrar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Scissors className="h-6 w-6 text-[#D4A843]" />
            <span className="font-heading text-2xl font-bold text-white">
              BarberBook
            </span>
          </div>
          <p className="text-gray-400 text-sm">Crie sua conta gratuitamente</p>
        </div>

        <div className="bg-[#1A1A1A] rounded-xl border border-[#2A2A2A] p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Nome da barbearia *
              </label>
              <Input
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Ex: Barbearia do João"
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Link da sua barbearia *
              </label>
              <div className="flex">
                <span className="flex items-center px-3 rounded-l-md border border-r-0 border-[#2A2A2A] bg-[#2A2A2A] text-gray-500 text-sm">
                  {appUrl}/
                </span>
                <Input
                  value={slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="minha-barbearia"
                  className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600 rounded-l-none"
                  pattern="^[a-z0-9-]+$"
                  required
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Apenas letras minúsculas, números e hífens
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Email *</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Senha *</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                minLength={6}
                className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Telefone</label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(67) 3333-3333"
                  className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">WhatsApp</label>
                <Input
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(67) 99999-9999"
                  className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
            >
              {loading ? "Criando conta..." : "Criar conta"}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            Já tem conta?{" "}
            <Link href="/login" className="text-[#D4A843] hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
