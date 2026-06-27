import sql from "./db";

interface SlotParams {
  barbeariaId: number;
  barbeiroId: number | null;
  date: string;
  durationMinutes: number;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (minutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

function hasConflict(
  slotStart: number,
  slotEnd: number,
  existingStart: number,
  existingEnd: number
): boolean {
  return slotStart < existingEnd && slotEnd > existingStart;
}

export async function getAvailableSlots(
  params: SlotParams
): Promise<string[]> {
  const { barbeariaId, barbeiroId, date, durationMinutes } = params;

  // Day of week: 0 = Sunday, 6 = Saturday (matches DB column)
  const dateObj = new Date(date + "T00:00:00");
  const dayOfWeek = dateObj.getDay();

  const horarios = await sql`
    SELECT open_time, close_time, is_closed
    FROM horarios_funcionamento
    WHERE barbearia_id = ${barbeariaId}
      AND day_of_week = ${dayOfWeek}
  `;

  if (!horarios[0] || horarios[0].is_closed) return [];

  const openTime = horarios[0].open_time as string;
  const closeTime = horarios[0].close_time as string;

  const openMinutes = timeToMinutes(openTime);
  const closeMinutes = timeToMinutes(closeTime);

  const allSlots: string[] = [];
  for (let t = openMinutes; t + durationMinutes <= closeMinutes; t += durationMinutes) {
    allSlots.push(minutesToTime(t));
  }

  // Fetch confirmed appointments for the day
  const agendamentos = barbeiroId
    ? await sql`
        SELECT start_time, end_time FROM agendamentos
        WHERE barbearia_id = ${barbeariaId}
          AND barbeiro_id = ${barbeiroId}
          AND date = ${date}
          AND status = 'confirmado'
      `
    : await sql`
        SELECT start_time, end_time FROM agendamentos
        WHERE barbearia_id = ${barbeariaId}
          AND date = ${date}
          AND status = 'confirmado'
      `;

  // Fetch blocks for the day
  const bloqueios = barbeiroId
    ? await sql`
        SELECT start_time, end_time FROM bloqueios
        WHERE barbearia_id = ${barbeariaId}
          AND date = ${date}
          AND (barbeiro_id = ${barbeiroId} OR barbeiro_id IS NULL)
      `
    : await sql`
        SELECT start_time, end_time FROM bloqueios
        WHERE barbearia_id = ${barbeariaId}
          AND date = ${date}
      `;

  const busy = [...agendamentos, ...bloqueios].map((r) => ({
    start: timeToMinutes(r.start_time as string),
    end: timeToMinutes(r.end_time as string),
  }));

  return allSlots.filter((slot) => {
    const slotStart = timeToMinutes(slot);
    const slotEnd = slotStart + durationMinutes;
    return !busy.some((b) => hasConflict(slotStart, slotEnd, b.start, b.end));
  });
}
