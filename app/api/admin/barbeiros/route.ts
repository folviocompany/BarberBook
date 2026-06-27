import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);

  const barbeiros = await sql`
    SELECT id, name, photo_url, active, created_at
    FROM barbeiros
    WHERE barbearia_id = ${barbeariaId}
    ORDER BY name
  `;

  return Response.json({ barbeiros });
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const barbeariaId = Number(session.barbeariaId);
  const body = await request.json();
  const { name, photoUrl } = body;

  if (!name) {
    return Response.json({ error: "Nome é obrigatório" }, { status: 400 });
  }

  const [barbeiro] = await sql`
    INSERT INTO barbeiros (barbearia_id, name, photo_url)
    VALUES (${barbeariaId}, ${name}, ${photoUrl ?? null})
    RETURNING *
  `;

  return Response.json(barbeiro, { status: 201 });
}
