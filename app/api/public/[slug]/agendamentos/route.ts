import { NextRequest } from "next/server";
import sql from "@/lib/db";
import { getAvailableSlots } from "@/lib/slots";

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    const body = await request.json();
    const { servicoId, barbeiroId, clientName, clientPhone, date, startTime } = body;

    if (!servicoId || !clientName || !clientPhone || !date || !startTime) {
      return Response.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
    }

    const barbearia = await sql`
      SELECT id FROM barbearias WHERE slug = ${slug} AND active = true
    `;
    if (!barbearia[0]) {
      return Response.json({ error: "Barbearia não encontrada" }, { status: 404 });
    }
    const barbeariaId = barbearia[0].id as number;

    // Always fetch duration from DB — never trust client
    const servico = await sql`
      SELECT duration_minutes FROM servicos
      WHERE id = ${Number(servicoId)} AND barbearia_id = ${barbeariaId} AND active = true
    `;
    if (!servico[0]) {
      return Response.json({ error: "Serviço não encontrado" }, { status: 404 });
    }
    const durationMinutes = servico[0].duration_minutes as number;

    // Server-side slot validation
    const availableSlots = await getAvailableSlots({
      barbeariaId,
      barbeiroId: barbeiroId ? Number(barbeiroId) : null,
      date,
      durationMinutes,
    });

    if (!availableSlots.includes(startTime)) {
      return Response.json(
        { error: "Horário não disponível" },
        { status: 409 }
      );
    }

    // Calculate end time
    const [h, m] = startTime.split(":").map(Number);
    const endMinutes = h * 60 + m + durationMinutes;
    const endTime = `${Math.floor(endMinutes / 60).toString().padStart(2, "0")}:${(endMinutes % 60).toString().padStart(2, "0")}`;

    const [agendamento] = await sql`
      INSERT INTO agendamentos
        (barbearia_id, barbeiro_id, servico_id, client_name, client_phone, date, start_time, end_time, status)
      VALUES
        (${barbeariaId}, ${barbeiroId ? Number(barbeiroId) : null}, ${Number(servicoId)},
         ${clientName}, ${clientPhone}, ${date}, ${startTime}, ${endTime}, 'confirmado')
      RETURNING *
    `;

    return Response.json(agendamento, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}
