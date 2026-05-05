import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ModuleService } from './module.service';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Module,
  CreateModuleDto,
  UpdateModuleDto
} from '../../../shared/models';

describe('ModuleService', () => {
  let service: ModuleService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/modules`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ModuleService]
    });
    service = TestBed.inject(ModuleService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse correctamente el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('debe retornar una lista de módulos (Éxito)', async () => {
      const mockResponse: ApiResponse<Module[]> = {
        statusCode: 200,
        message: 'Success',
        data: [{ id: '1', name: 'Module 1', description: 'Desc 1', active: true }]
      };

      const promise = service.getAll();
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.length).toBe(1);
      expect(res.data?.[0].name).toBe('Module 1');
    });

    it('debe manejar error al obtener módulos (Error)', async () => {
      const promise = service.getAll();
      const req = httpMock.expectOne(baseUrl);
      req.flush('Error de red', { status: 500, statusText: 'Server Error' });

      try {
        await promise;
      } catch (error: any) {
        expect(error.status).toBe(500);
      }
    });
  });

  describe('create', () => {
    it('debe crear un módulo correctamente (Éxito)', async () => {
      const dto: CreateModuleDto = { name: 'New Module', description: 'New Desc' };
      const mockResponse: ApiResponse<Module> = {
        statusCode: 201,
        message: 'Created',
        data: { id: '2', ...dto, active: true }
      };

      const promise = service.create(dto);
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.id).toBe('2');
      expect(res.data?.name).toBe('New Module');
    });

    it('debe manejar error al crear módulo (Error)', async () => {
      const dto: CreateModuleDto = { name: '', description: '' };
      const promise = service.create(dto);
      const req = httpMock.expectOne(baseUrl);
      req.flush('Bad Request', { status: 400, statusText: 'Invalid Data' });

      try {
        await promise;
      } catch (error: any) {
        expect(error.status).toBe(400);
      }
    });
  });

  describe('update', () => {
    it('debe actualizar un módulo correctamente (Éxito)', async () => {
      const dto: UpdateModuleDto = { name: 'Updated Name' };
      const moduleId = '1';
      const mockResponse: ApiResponse<Module> = {
        statusCode: 200,
        message: 'Updated',
        data: { id: moduleId, name: 'Updated Name', description: 'Desc', active: true }
      };

      const promise = service.update(moduleId, dto);
      const req = httpMock.expectOne(`${baseUrl}/${moduleId}`);
      expect(req.request.method).toBe('PATCH');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.name).toBe('Updated Name');
    });

    it('debe manejar error al actualizar módulo (Error)', async () => {
      const moduleId = '999';
      const promise = service.update(moduleId, { name: 'Test' });
      const req = httpMock.expectOne(`${baseUrl}/${moduleId}`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });

      try {
        await promise;
      } catch (error: any) {
        expect(error.status).toBe(404);
      }
    });
  });

  describe('delete', () => {
    it('debe eliminar un módulo correctamente (Éxito)', async () => {
      const moduleId = '1';
      const mockResponse: ApiResponse<null> = {
        statusCode: 200,
        message: 'Deleted',
        data: null
      };

      const promise = service.delete(moduleId);
      const req = httpMock.expectOne(`${baseUrl}/${moduleId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.statusCode).toBe(200);
    });

    it('debe manejar error al eliminar módulo (Error)', async () => {
      const moduleId = '999';
      const promise = service.delete(moduleId);
      const req = httpMock.expectOne(`${baseUrl}/${moduleId}`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });

      try {
        await promise;
      } catch (error: any) {
        expect(error.status).toBe(404);
      }
    });
  });
});
