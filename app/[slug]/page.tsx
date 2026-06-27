import { notFound } from "next/navigation";
import Link from "next/link";
import { Scissors, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import sql from "@/lib/db";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props) {
  const rows = await sql`
    SELECT name FROM barbearias WHERE slug = ${params.slug} AND active = true
  `;
  if (!rows[0]) return { title: "Barbearia não encontrada" };
  return { title: `${rows[0].name} — BarberBook` };
}

export default async function PublicBarbeariaPage({ params }: Props) {
  const { slug } = params;

  const barbearia = await sql`
    SELECT id, slug, name, phone, whatsapp, address, logo_url
    FROM barbearias
    WHERE slug = ${slug} AND active = true
  `;
  if (!barbearia[0]) notFound();
  const b = barbearia[0];

  const servicos = await sql`
    SELECT id, name, description, duration_minutes, price
    FROM servicos
    WHERE barbearia_id = ${b.id} AND active = true
    ORDER BY name
  `;

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#2A2A2A] bg-[#1A1A1A]">
        <div className="max-w-3xl mx-auto px-4 py-6 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-[#2A2A2A] flex items-center justify-center flex-shrink-0 overflow-hidden">
            {b.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.logo_url as string} alt={b.name as string} className="h-full w-full object-cover" />
            ) : (
              <Scissors className="h-6 w-6 text-[#D4A843]" />
            )}
          </div>
          <div>
            <h1 className="font-heading text-xl font-bold text-white">{b.name as string}</h1>
            {b.address && (
              <p className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                <MapPin className="h-3 w-3" />
                {b.address as string}
              </p>
            )}
            {b.phone && (
              <p className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                <Phone className="h-3 w-3" />
                {b.phone as string}
              </p>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Services */}
        <section>
          <h2 className="font-heading text-xl font-semibold text-white mb-4">
            Serviços
          </h2>
          {servicos.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhum serviço disponível.</p>
          ) : (
            <div className="space-y-3">
              {servicos.map((s) => (
                <div
                  key={s.id as number}
                  className="flex items-center justify-between p-4 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]"
                >
                  <div>
                    <p className="text-white font-medium">{s.name as string}</p>
                    {s.description && (
                      <p className="text-xs text-gray-500 mt-0.5">{s.description as string}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      {s.duration_minutes as number} min
                    </p>
                  </div>
                  <span className="text-[#D4A843] font-semibold">
                    R$ {Number(s.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <Button
          render={<Link href={`/${slug}/agendar`} />}
          size="lg"
          className="w-full bg-[#D4A843] hover:bg-[#C49733] text-[#0A0A0A] font-semibold text-base"
        >
          Agendar agora
        </Button>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-[#2A2A2A] text-center">
        <p className="text-xs text-gray-600">
          Agendamento online por{" "}
          <span className="text-[#D4A843]">BarberBook</span>
        </p>
      </footer>
    </div>
  );
}
