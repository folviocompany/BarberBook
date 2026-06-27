"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle } from "lucide-react";

interface Config {
  id: number;
  slug: string;
  name: string;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  logo_url: string | null;
  owner_email: string;
}

export default function ConfiguracoesPage() {
  const [config, setConfig] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    phone: "",
    whatsapp: "",
    address: "",
    logoUrl: "",
  });

  async function fetchConfig() {
    try {
      const res = await fetch("/api/admin/configuracoes");
      const data = await res.json();
      setConfig(data);
      setForm({
        name: data.name ?? "",
        slug: data.slug ?? "",
        phone: data.phone ?? "",
        whatsapp: data.whatsapp ?? "",
        address: data.address ?? "",
        logoUrl: data.logo_url ?? "",
      });
    } catch {
      toast.error("Erro ao carregar configurações");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchConfig(); }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[a-z0-9-]+$/.test(form.slug)) {
      toast.error("Slug inválido");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/configuracoes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug,
          phone: form.phone || null,
          whatsapp: form.whatsapp || null,
          address: form.address || null,
          logoUrl: form.logoUrl || null,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }
      toast.success("Configurações salvas!");
      fetchConfig();
    } catch (err: any) {
      toast.error(err.message ?? "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  const field = (label: string, key: keyof typeof form, props?: object) => (
    <div>
      <label className="block text-sm text-gray-400 mb-1">{label}</label>
      <Input
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className="bg-[#0A0A0A] border-[#2A2A2A] text-white placeholder:text-gray-600"
        {...props}
      />
    </div>
  );

  if (loading) {
    return (
      <div className="p-6">
        <div className="h-64 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Configurações</h1>
        <p className="text-gray-400 text-sm mt-1">Dados da barbearia</p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="p-4 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] space-y-4">
          {field("Nome da barbearia", "name", { required: true })}

          <div>
            <label className="block text-sm text-gray-400 mb-1">Slug (link público)</label>
            <Input
              value={form.slug}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                }))
              }
              className="bg-[#0A0A0A] border-[#2A2A2A] text-white"
              required
            />
            {form.slug !== config?.slug && (
              <div className="flex items-center gap-2 mt-2 p-2 rounded bg-yellow-500/10 border border-yellow-500/20">
                <AlertTriangle className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                <p className="text-xs text-yellow-300">
                  Alterar o slug muda o link público da barbearia. Informe seus clientes.
                </p>
              </div>
            )}
          </div>

          {field("Email do proprietário", "name", { disabled: true, value: config?.owner_email ?? "" })}
          {field("Telefone", "phone")}
          {field("WhatsApp", "whatsapp")}
          {field("Endereço", "address")}
          {field("URL do logo", "logoUrl", { placeholder: "https://..." })}
        </div>

        <Button
          type="submit"
          disabled={saving}
          className="bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold"
        >
          {saving ? "Salvando..." : "Salvar configurações"}
        </Button>
      </form>
    </div>
  );
}
