import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Module,
  CreateModuleDto,
  UpdateModuleDto,
} from '../../../shared/models';

@Injectable({ providedIn: 'root' })
export class ModuleService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/modules`;

  getAll(): Promise<ApiResponse<Module[]>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Module[]>>(this.baseUrl)
    );
  }

  getById(id: string): Promise<ApiResponse<Module>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Module>>(`${this.baseUrl}/${id}`)
    );
  }

  create(dto: CreateModuleDto): Promise<ApiResponse<Module>> {
    return firstValueFrom(
      this.http.post<ApiResponse<Module>>(this.baseUrl, dto)
    );
  }

  update(id: string, dto: UpdateModuleDto): Promise<ApiResponse<Module>> {
    return firstValueFrom(
      this.http.patch<ApiResponse<Module>>(`${this.baseUrl}/${id}`, dto)
    );
  }

  delete(id: string): Promise<ApiResponse<null>> {
    return firstValueFrom(
      this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`)
    );
  }
}
