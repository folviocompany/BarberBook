import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);

  const horarios = await sql`
    SELECT id, day_of_week, open_time, close_time, is_closed
    FROM horarios_funcionamento
    WHERE barbearia_id = ${barbeariaId}
    ORDER BY day_of_week
  `;

  return Response.json({ horarios });
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const body = await request.json();

  if (!Array.isArray(body) || body.length !== 7) {
    return Response.json({ error: "Envie os 7 dias da semana" }, { status: 400 });
  }

  for (const day of body) {
    await sql`
      UPDATE horarios_funcionamento
      SET
        open_time = ${day.openTime ?? null},
        close_time = ${day.closeTime ?? null},
        is_closed = ${day.isClosed}
      WHERE barbearia_id = ${barbeariaId} AND day_of_week = ${day.dayOfWeek}
    `;
  }

  const horarios = await sql`
    SELECT id, day_of_week, open_time, close_time, is_closed
    FROM horarios_funcionamento
    WHERE barbearia_id = ${barbeariaId}
    ORDER BY day_of_week
  `;

  return Response.json({ horarios });
}
