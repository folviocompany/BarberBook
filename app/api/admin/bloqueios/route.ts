import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const body = await request.json();
  const { barbeiroId, date, startTime, endTime, reason } = body;

  if (!date || !startTime || !endTime) {
    return Response.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
  }

  const [bloqueio] = await sql`
    INSERT INTO bloqueios (barbearia_id, barbeiro_id, date, start_time, end_time, reason)
    VALUES (${barbeariaId}, ${barbeiroId ?? null}, ${date}, ${startTime}, ${endTime}, ${reason ?? null})
    RETURNING *
  `;

  return Response.json(bloqueio, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);

  const bloqueios = await sql`
    SELECT b.*, ba.name AS barbeiro_name
    FROM bloqueios b
    LEFT JOIN barbeiros ba ON ba.id = b.barbeiro_id
    WHERE b.barbearia_id = ${barbeariaId}
    ORDER BY b.date DESC, b.start_time
  `;

  return Response.json({ bloqueios });
}
