import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const today = new Date().toISOString().split("T")[0];

  const stats = await sql`
    SELECT
      COUNT(*) FILTER (WHERE status != 'cancelado') AS total,
      COUNT(*) FILTER (WHERE status = 'confirmado') AS confirmados,
      COUNT(*) FILTER (WHERE status = 'cancelado') AS cancelados,
      COUNT(*) FILTER (WHERE status = 'concluido') AS concluidos
    FROM agendamentos
    WHERE barbearia_id = ${barbeariaId} AND date = ${today}
  `;

  const proximos = await sql`
    SELECT
      a.id,
      a.client_name,
      a.start_time,
      a.status,
      s.name AS service_name,
      b.name AS barbeiro_name
    FROM agendamentos a
    LEFT JOIN servicos s ON s.id = a.servico_id
    LEFT JOIN barbeiros b ON b.id = a.barbeiro_id
    WHERE a.barbearia_id = ${barbeariaId}
      AND a.date = ${today}
      AND a.status = 'confirmado'
    ORDER BY a.start_time
    LIMIT 20
  `;

  return Response.json({
    hoje: {
      total: Number(stats[0].total),
      confirmados: Number(stats[0].confirmados),
      cancelados: Number(stats[0].cancelados),
      concluidos: Number(stats[0].concluidos),
    },
    proximosAgendamentos: proximos.map((a) => ({
      id: a.id,
      clientName: a.client_name,
      serviceName: a.service_name,
      barbeiroName: a.barbeiro_name,
      startTime: a.start_time,
      status: a.status,
    })),
  });
}
