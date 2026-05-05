import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ApiResponse, Comment, CreateCommentDto } from '../../../shared/models';

@Injectable({ providedIn: 'root' })
export class CommentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/comments`;

  getByTicketId(ticketId: string): Promise<ApiResponse<Comment[]>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Comment[]>>(`${this.baseUrl}/${ticketId}`)
    );
  }

  create(dto: CreateCommentDto): Promise<ApiResponse<Comment>> {
    return firstValueFrom(
      this.http.post<ApiResponse<Comment>>(this.baseUrl, dto)
    );
  }
}
