export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface TicketUser {
  id?: string;
  name: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  user: TicketUser;
  assignee: TicketUser | null;
  user_id?: string;
  assigned_to?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CreateTicketDto {
  title: string;
  description: string;
  priority: TicketPriority;
  user_id: string;
}

export interface UpdateTicketStatusDto {
  status: TicketStatus;
}

export interface UpdateTicketStatusResponse {
  id: string;
  status: TicketStatus;
  updated_at: string;
}

export interface Assignment {
  ticket_id: string;
  assignee_id: string;
  assignee: TicketUser;
}
