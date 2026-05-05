import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Profile,
  CreateProfileDto,
  UpdateProfileDto,
} from '../../../shared/models';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/profiles`;

  getAll(): Promise<ApiResponse<Profile[]>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Profile[]>>(this.baseUrl)
    );
  }

  getById(id: string): Promise<ApiResponse<Profile>> {
    return firstValueFrom(
      this.http.get<ApiResponse<Profile>>(`${this.baseUrl}/${id}`)
    );
  }

  create(dto: CreateProfileDto): Promise<ApiResponse<Profile>> {
    return firstValueFrom(
      this.http.post<ApiResponse<Profile>>(this.baseUrl, dto)
    );
  }

  update(id: string, dto: UpdateProfileDto): Promise<ApiResponse<Profile>> {
    return firstValueFrom(
      this.http.patch<ApiResponse<Profile>>(`${this.baseUrl}/${id}`, dto)
    );
  }

  delete(id: string): Promise<ApiResponse<null>> {
    return firstValueFrom(
      this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`)
    );
  }
}
