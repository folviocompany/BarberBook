import { NextRequest } from "next/server";
import sql from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;

  const rows = await sql`
    SELECT id, slug, name, phone, whatsapp, address, logo_url
    FROM barbearias
    WHERE slug = ${slug} AND active = true
  `;

  if (!rows[0]) {
    return Response.json({ error: "Barbearia não encontrada" }, { status: 404 });
  }

  const b = rows[0];
  return Response.json({
    id: b.id,
    slug: b.slug,
    name: b.name,
    phone: b.phone,
    whatsapp: b.whatsapp,
    address: b.address,
    logoUrl: b.logo_url,
  });
}
