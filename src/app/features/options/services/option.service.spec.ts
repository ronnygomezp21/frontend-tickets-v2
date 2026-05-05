import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { OptionService } from './option.service';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Option,
  CreateOptionDto,
  UpdateOptionDto
} from '../../../shared/models';

describe('OptionService', () => {
  let service: OptionService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/options`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OptionService]
    });
    service = TestBed.inject(OptionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse correctamente el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('debe retornar una lista de opciones (Éxito)', async () => {
      const mockResponse: ApiResponse<Option[]> = {
        statusCode: 200,
        message: 'Success',
        data: [{ id: '1', name: 'Option 1', path: '/option', icon: 'fa fa-user', module_id: '1', module: { id: '1', name: 'Module', description: 'Desc', active: true } }]
      };

      const promise = service.getAll();
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.length).toBe(1);
      expect(res.data?.[0].name).toBe('Option 1');
    });

    it('debe manejar error al obtener opciones (Error)', async () => {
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
    it('debe crear una opción correctamente (Éxito)', async () => {
      const dto: CreateOptionDto = { name: 'New Option', path: '/option', icon: 'fa fa-user', module_id: '1' };
      const mockResponse: ApiResponse<Option> = {
        statusCode: 201,
        message: 'Created',
        data: { id: '2', name: 'New Option', path: '/option', icon: 'fa fa-user', module_id: '1', module: { id: '1', name: 'Module', description: 'Desc', active: true } }
      };

      const promise = service.create(dto);
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.id).toBe('2');
    });

    it('debe manejar error al crear opción (Error)', async () => {
      const dto: CreateOptionDto = { name: '', path: '', icon: '', module_id: '' };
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
    it('debe actualizar una opción correctamente (Éxito)', async () => {
      const dto: UpdateOptionDto = { name: 'Updated Name' };
      const optionId = '1';
      const mockResponse: ApiResponse<Option> = {
        statusCode: 200,
        message: 'Updated',
        data: { id: optionId, name: 'Updated Name', path: '/option', icon: 'fa fa-user', module_id: '1', module: { id: '1', name: 'Module', description: 'Desc', active: true } }
      };

      const promise = service.update(optionId, dto);
      const req = httpMock.expectOne(`${baseUrl}/${optionId}`);
      expect(req.request.method).toBe('PATCH');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.name).toBe('Updated Name');
    });
  });

  describe('delete', () => {
    it('debe eliminar una opción correctamente (Éxito)', async () => {
      const optionId = '1';
      const mockResponse: ApiResponse<null> = {
        statusCode: 200,
        message: 'Deleted',
        data: null
      };

      const promise = service.delete(optionId);
      const req = httpMock.expectOne(`${baseUrl}/${optionId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.statusCode).toBe(200);
    });
  });
});
