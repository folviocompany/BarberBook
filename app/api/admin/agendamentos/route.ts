import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get("date");
  const status = searchParams.get("status");
  const barbeiroId = searchParams.get("barbeiroId");

  const agendamentos = await sql`
    SELECT
      a.id,
      a.client_name,
      a.client_phone,
      a.date,
      a.start_time,
      a.end_time,
      a.status,
      a.created_at,
      s.name AS service_name,
      b.name AS barbeiro_name
    FROM agendamentos a
    LEFT JOIN servicos s ON s.id = a.servico_id
    LEFT JOIN barbeiros b ON b.id = a.barbeiro_id
    WHERE a.barbearia_id = ${barbeariaId}
      AND (${date}::text IS NULL OR a.date = ${date}::date)
      AND (${status}::text IS NULL OR a.status = ${status})
      AND (${barbeiroId}::text IS NULL OR a.barbeiro_id = ${barbeiroId}::integer)
    ORDER BY a.date DESC, a.start_time ASC
  `;

  return Response.json({ agendamentos });
}
