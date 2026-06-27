import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);

  const rows = await sql`
    SELECT id, slug, name, phone, whatsapp, address, logo_url, owner_email, plan, active, created_at, updated_at
    FROM barbearias
    WHERE id = ${barbeariaId}
  `;

  if (!rows[0]) return Response.json({ error: "Não encontrado" }, { status: 404 });

  return Response.json(rows[0]);
}

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const body = await request.json();
  const { name, phone, whatsapp, address, logoUrl, slug } = body;

  if (slug && !/^[a-z0-9-]+$/.test(slug)) {
    return Response.json({ error: "Slug inválido" }, { status: 400 });
  }

  if (slug) {
    const conflict = await sql`
      SELECT id FROM barbearias WHERE slug = ${slug} AND id != ${barbeariaId}
    `;
    if (conflict[0]) {
      return Response.json({ error: "Slug já em uso" }, { status: 409 });
    }
  }

  const rows = await sql`
    UPDATE barbearias
    SET
      name = COALESCE(${name ?? null}, name),
      phone = COALESCE(${phone ?? null}, phone),
      whatsapp = COALESCE(${whatsapp ?? null}, whatsapp),
      address = COALESCE(${address ?? null}, address),
      logo_url = COALESCE(${logoUrl ?? null}, logo_url),
      slug = COALESCE(${slug ?? null}, slug),
      updated_at = NOW()
    WHERE id = ${barbeariaId}
    RETURNING id, slug, name, phone, whatsapp, address, logo_url, owner_email, plan, updated_at
  `;

  return Response.json(rows[0]);
}
