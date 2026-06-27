import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import sql from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, slug, ownerEmail, password, phone, whatsapp } = body;

    if (!name || !slug || !ownerEmail || !password) {
      return Response.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
    }

    if (!/^[a-z0-9-]+$/.test(slug)) {
      return Response.json(
        { error: "Slug inválido. Use apenas letras minúsculas, números e hífens." },
        { status: 400 }
      );
    }

    const existing = await sql`
      SELECT id FROM barbearias
      WHERE slug = ${slug} OR owner_email = ${ownerEmail}
      LIMIT 1
    `;

    if (existing.length > 0) {
      return Response.json(
        { error: "Slug ou email já cadastrado." },
        { status: 409 }
      );
    }

    const passwordHash = bcrypt.hashSync(password, 12);

    const [barbearia] = await sql`
      INSERT INTO barbearias (slug, name, owner_email, password_hash, phone, whatsapp)
      VALUES (${slug}, ${name}, ${ownerEmail}, ${passwordHash}, ${phone ?? null}, ${whatsapp ?? null})
      RETURNING id, slug
    `;

    // Default business hours: Mon-Fri 9h-18h, Sat 9h-13h, Sun closed
    const defaults = [
      { day: 0, open: null, close: null, closed: true },
      { day: 1, open: "09:00", close: "18:00", closed: false },
      { day: 2, open: "09:00", close: "18:00", closed: false },
      { day: 3, open: "09:00", close: "18:00", closed: false },
      { day: 4, open: "09:00", close: "18:00", closed: false },
      { day: 5, open: "09:00", close: "18:00", closed: false },
      { day: 6, open: "09:00", close: "13:00", closed: false },
    ];

    for (const d of defaults) {
      await sql`
        INSERT INTO horarios_funcionamento
          (barbearia_id, day_of_week, open_time, close_time, is_closed)
        VALUES
          (${barbearia.id}, ${d.day}, ${d.open}, ${d.close}, ${d.closed})
      `;
    }

    return Response.json({ slug: barbearia.slug }, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}
