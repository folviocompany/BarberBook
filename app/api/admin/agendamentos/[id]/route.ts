import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

const VALID_STATUSES = ["confirmado", "cancelado", "concluido"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const id = Number(params.id);
  const body = await request.json();
  const { status } = body;

  if (!VALID_STATUSES.includes(status)) {
    return Response.json({ error: "Status inválido" }, { status: 400 });
  }

  const rows = await sql`
    UPDATE agendamentos
    SET status = ${status}
    WHERE id = ${id} AND barbearia_id = ${barbeariaId}
    RETURNING *
  `;

  if (!rows[0]) {
    return Response.json({ error: "Agendamento não encontrado" }, { status: 404 });
  }

  return Response.json(rows[0]);
}
