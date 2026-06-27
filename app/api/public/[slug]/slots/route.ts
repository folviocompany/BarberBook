import { NextRequest } from "next/server";
import sql from "@/lib/db";
import { getAvailableSlots } from "@/lib/slots";

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get("date");
  const servicoId = searchParams.get("servicoId");
  const barbeiroId = searchParams.get("barbeiroId");

  if (!date || !servicoId) {
    return Response.json({ error: "Parâmetros obrigatórios: date, servicoId" }, { status: 400 });
  }

  const barbearia = await sql`
    SELECT id FROM barbearias WHERE slug = ${slug} AND active = true
  `;
  if (!barbearia[0]) {
    return Response.json({ error: "Barbearia não encontrada" }, { status: 404 });
  }

  const servico = await sql`
    SELECT duration_minutes FROM servicos
    WHERE id = ${Number(servicoId)} AND barbearia_id = ${barbearia[0].id} AND active = true
  `;
  if (!servico[0]) {
    return Response.json({ error: "Serviço não encontrado" }, { status: 404 });
  }

  const slots = await getAvailableSlots({
    barbeariaId: barbearia[0].id as number,
    barbeiroId: barbeiroId ? Number(barbeiroId) : null,
    date,
    durationMinutes: servico[0].duration_minutes as number,
  });

  return Response.json({ slots });
}
