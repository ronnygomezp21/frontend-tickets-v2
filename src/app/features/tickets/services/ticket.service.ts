import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Ticket,
  CreateTicketDto,
  UpdateTicketStatusDto,
  UpdateTicketStatusResponse,
} from '../../../shared/models';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/tickets`;

  getAll(): Promise<ApiResponse<Ticket[]>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Ticket[]>>(this.baseUrl)
    );
  }

  create(dto: CreateTicketDto): Promise<ApiResponse<Ticket>> {
    return firstValueFrom(
      this.http.post<ApiResponse<Ticket>>(this.baseUrl, dto)
    );
  }

  updateStatus(id: string, dto: UpdateTicketStatusDto): Promise<ApiResponse<UpdateTicketStatusResponse>> {
    return firstValueFrom(
      this.http.patch<ApiResponse<UpdateTicketStatusResponse>>(
        `${this.baseUrl}/${id}/status`,
        dto
      )
    );
  }
}
