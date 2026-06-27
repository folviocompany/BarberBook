import { NextRequest } from "next/server";
import sql from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;

  const barbearia = await sql`
    SELECT id FROM barbearias WHERE slug = ${slug} AND active = true
  `;
  if (!barbearia[0]) {
    return Response.json({ error: "Barbearia não encontrada" }, { status: 404 });
  }

  const servicos = await sql`
    SELECT id, name, description, duration_minutes, price
    FROM servicos
    WHERE barbearia_id = ${barbearia[0].id} AND active = true
    ORDER BY name
  `;

  return Response.json({
    servicos: servicos.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      durationMinutes: s.duration_minutes,
      price: Number(s.price),
    })),
  });
}
