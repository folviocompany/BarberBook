import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Scissors } from "lucide-react";
import { BookingFlow } from "@/components/public/BookingFlow";
import sql from "@/lib/db";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props) {
  const rows = await sql`
    SELECT name FROM barbearias WHERE slug = ${params.slug} AND active = true
  `;
  if (!rows[0]) return { title: "Barbearia não encontrada" };
  return { title: `Agendar — ${rows[0].name}` };
}

export default async function AgendarPage({ params }: Props) {
  const { slug } = params;

  const barbearia = await sql`
    SELECT id, name FROM barbearias WHERE slug = ${slug} AND active = true
  `;
  if (!barbearia[0]) notFound();
  const b = barbearia[0];

  const [servicos, barbeiros] = await Promise.all([
    sql`
      SELECT id, name, description, duration_minutes, price
      FROM servicos
      WHERE barbearia_id = ${b.id} AND active = true
      ORDER BY name
    `,
    sql`
      SELECT id, name, photo_url
      FROM barbeiros
      WHERE barbearia_id = ${b.id} AND active = true
      ORDER BY name
    `,
  ]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <header className="border-b border-[#2A2A2A] bg-[#1A1A1A]">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href={`/${slug}`}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-2">
            <Scissors className="h-4 w-4 text-[#D4A843]" />
            <span className="font-heading text-white font-semibold">
              {b.name as string}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        <BookingFlow
          slug={slug}
          servicos={servicos.map((s) => ({
            id: s.id as number,
            name: s.name as string,
            description: s.description as string | null,
            durationMinutes: s.duration_minutes as number,
            price: Number(s.price),
          }))}
          barbeiros={barbeiros.map((b) => ({
            id: b.id as number,
            name: b.name as string,
            photoUrl: b.photo_url as string | null,
          }))}
        />
      </main>

      <footer className="py-6 text-center">
        <p className="text-xs text-gray-600">
          Agendamento online por{" "}
          <span className="text-[#D4A843]">BarberBook</span>
        </p>
      </footer>
    </div>
  );
}
