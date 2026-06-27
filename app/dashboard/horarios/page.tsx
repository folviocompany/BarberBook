import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sql from "@/lib/db";
import { HoursForm } from "@/components/admin/HoursForm";

export default async function HorariosPage() {
  const session = await getServerSession(authOptions);
  const barbeariaId = Number(session!.barbeariaId);

  const horarios = await sql`
    SELECT id, day_of_week, open_time, close_time, is_closed
    FROM horarios_funcionamento
    WHERE barbearia_id = ${barbeariaId}
    ORDER BY day_of_week
  `;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Horários</h1>
        <p className="text-gray-400 text-sm mt-1">
          Configure os horários de funcionamento da barbearia
        </p>
      </div>

      <HoursForm
        initialHorarios={horarios.map((h) => ({
          id: h.id as number,
          day_of_week: h.day_of_week as number,
          open_time: h.open_time as string | null,
          close_time: h.close_time as string | null,
          is_closed: h.is_closed as boolean,
        }))}
      />
    </div>
  );
}
