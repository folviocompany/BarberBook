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
  const { name, photoUrl, active } = body;

  const rows = await sql`
    UPDATE barbeiros
    SET
      name = COALESCE(${name ?? null}, name),
      photo_url = COALESCE(${photoUrl ?? null}, photo_url),
      active = COALESCE(${active ?? null}, active)
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING *
  `;

  if (!rows[0]) {
    return Response.json({ error: "Barbeiro não encontrado" }, { status: 404 });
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

  // Soft delete — never remove from DB
  const rows = await sql`
    UPDATE barbeiros SET active = false
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING id
  `;

  if (!rows[0]) {
    return Response.json({ error: "Barbeiro não encontrado" }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
