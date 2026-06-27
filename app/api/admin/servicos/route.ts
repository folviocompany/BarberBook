import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);

  const servicos = await sql`
    SELECT id, name, description, duration_minutes, price, active, created_at
    FROM servicos
    WHERE barbearia_id = ${barbeariaId}
    ORDER BY name
  `;

  return Response.json({ servicos });
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const body = await request.json();
  const { name, description, durationMinutes, price } = body;

  if (!name || !durationMinutes || price === undefined) {
    return Response.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
  }

  const [servico] = await sql`
    INSERT INTO servicos (barbearia_id, name, description, duration_minutes, price)
    VALUES (${barbeariaId}, ${name}, ${description ?? null}, ${Number(durationMinutes)}, ${Number(price)})
    RETURNING *
  `;

  return Response.json(servico, { status: 201 });
}
