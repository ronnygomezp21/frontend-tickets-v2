import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Option,
  CreateOptionDto,
  UpdateOptionDto,
} from '../../../shared/models';

@Injectable({ providedIn: 'root' })
export class OptionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/options`;

  getAll(): Promise<ApiResponse<Option[]>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Option[]>>(this.baseUrl)
    );
  }

  getById(id: string): Promise<ApiResponse<Option>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Option>>(`${this.baseUrl}/${id}`)
    );
  }

  create(dto: CreateOptionDto): Promise<ApiResponse<Option>> {
    return firstValueFrom(
      this.http.post<ApiResponse<Option>>(this.baseUrl, dto)
    );
  }

  update(id: string, dto: UpdateOptionDto): Promise<ApiResponse<Option>> {
    return firstValueFrom(
      this.http.patch<ApiResponse<Option>>(`${this.baseUrl}/${id}`, dto)
    );
  }

  delete(id: string): Promise<ApiResponse<null>> {
    return firstValueFrom(
      this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`)
    );
  }
}
