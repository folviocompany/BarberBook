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

  const barbeiros = await sql`
    SELECT id, name, photo_url
    FROM barbeiros
    WHERE barbearia_id = ${barbearia[0].id} AND active = true
    ORDER BY name
  `;

  return Response.json({
    barbeiros: barbeiros.map((b) => ({
      id: b.id,
      name: b.name,
      photoUrl: b.photo_url,
    })),
  });
}
