export interface Barbearia {
  id: number;
  slug: string;
  name: string;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  logo_url: string | null;
  owner_email: string;
  plan: string;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Barbeiro {
  id: number;
  barbearia_id: number;
  name: string;
  photo_url: string | null;
  active: boolean;
  created_at: string;
}

export interface Servico {
  id: number;
  barbearia_id: number;
  name: string;
  description: string | null;
  duration_minutes: number;
  price: number;
  active: boolean;
  created_at: string;
}

export interface HorarioFuncionamento {
  id: number;
  barbearia_id: number;
  day_of_week: number;
  open_time: string | null;
  close_time: string | null;
  is_closed: boolean;
}

export interface Agendamento {
  id: number;
  barbearia_id: number;
  barbeiro_id: number | null;
  servico_id: number;
  client_name: string;
  client_phone: string;
  date: string;
  start_time: string;
  end_time: string;
  status: "confirmado" | "cancelado" | "concluido";
  created_at: string;
  // joined fields
  service_name?: string;
  barbeiro_name?: string;
}

export interface Bloqueio {
  id: number;
  barbearia_id: number;
  barbeiro_id: number | null;
  date: string;
  start_time: string;
  end_time: string;
  reason: string | null;
  created_at: string;
}

export interface DashboardStats {
  hoje: {
    total: number;
    confirmados: number;
    cancelados: number;
    concluidos: number;
  };
  proximosAgendamentos: Array<{
    id: number;
    clientName: string;
    serviceName: string;
    barbeiroName: string | null;
    startTime: string;
    status: string;
  }>;
}
