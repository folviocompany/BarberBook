import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const id = Number(params.id);
  const body = await request.json();
  const { name, description, durationMinutes, price, active } = body;

  const rows = await sql`
    UPDATE servicos
    SET
      name = COALESCE(${name ?? null}, name),
      description = COALESCE(${description ?? null}, description),
      duration_minutes = COALESCE(${durationMinutes ? Number(durationMinutes) : null}, duration_minutes),
      price = COALESCE(${price !== undefined ? Number(price) : null}, price),
      active = COALESCE(${active ?? null}, active)
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING *
  `;

  if (!rows[0]) {
    return Response.json({ error: "Serviço não encontrado" }, { status: 404 });
  }

  return Response.json(rows[0]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const id = Number(params.id);

  const rows = await sql`
    UPDATE servicos SET active = false
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING id
  `;

  if (!rows[0]) {
    return Response.json({ error: "Serviço não encontrado" }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
