import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const id = Number(params.id);

  const rows = await sql`
    DELETE FROM bloqueios
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING id
  `;

  if (!rows[0]) {
    return Response.json({ error: "Bloqueio não encontrado" }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
