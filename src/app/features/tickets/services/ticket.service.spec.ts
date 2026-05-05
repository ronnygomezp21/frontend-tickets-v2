import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TicketService } from './ticket.service';
import { environment } from '../../../../environments/environment';
import {
  ApiResponse,
  Ticket,
  CreateTicketDto,
  UpdateTicketStatusDto,
  UpdateTicketStatusResponse,
  TicketStatus
} from '../../../shared/models';

describe('TicketService', () => {
  let service: TicketService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/tickets`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TicketService]
    });
    service = TestBed.inject(TicketService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse correctamente el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('debe retornar una lista de tickets (Éxito)', async () => {
      const mockTickets: ApiResponse<Ticket[]> = {
        statusCode: 200,
        message: 'Success',
        data: [
          { id: '1', title: 'Ticket 1', description: 'Desc 1', status: 'OPEN', priority: 'LOW', user: { name: 'User 1' }, assignee: { name: 'Admin' } }
        ]
      };

      const promise = service.getAll();
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockTickets);

      const res = await promise;
      expect(res.data?.length).toBe(1);
      expect(res.data?.[0].title).toBe('Ticket 1');
    });

    it('debe manejar error al obtener tickets (Error)', async () => {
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
    it('debe crear un ticket correctamente (Éxito)', async () => {
      const dto: CreateTicketDto = { title: 'New', description: 'Desc', priority: 'HIGH', user_id: '1' };
      const mockResponse: ApiResponse<Ticket> = {
        statusCode: 201,
        message: 'Created',
        data: { id: '2', ...dto, status: 'OPEN', user: { name: 'Me' }} as any
      };

      const promise = service.create(dto);
      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.id).toBe('2');
      expect(res.data?.title).toBe('New');
    });

    it('debe manejar error al crear ticket (Error)', async () => {
      const dto: CreateTicketDto = { title: '', description: '', priority: 'LOW', user_id: '1' };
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

  describe('updateStatus', () => {
    it('debe actualizar el estado del ticket (Éxito)', async () => {
      const dto: UpdateTicketStatusDto = { status: 'RESOLVED' };
      const ticketId = '1';
      const mockResponse: ApiResponse<UpdateTicketStatusResponse> = {
        statusCode: 200,
        message: 'Updated',
        data: { id: ticketId, status: 'RESOLVED' } as any
      };

      const promise = service.updateStatus(ticketId, dto);
      const req = httpMock.expectOne(`${baseUrl}/${ticketId}/status`);
      expect(req.request.method).toBe('PATCH');
      req.flush(mockResponse);

      const res = await promise;
      expect(res.data?.status).toBe('RESOLVED');
    });

    it('debe manejar error al actualizar estado (Error)', async () => {
      const dto: UpdateTicketStatusDto = { status: 'IN_PROGRESS' };
      const ticketId = '999';
      const promise = service.updateStatus(ticketId, dto);
      const req = httpMock.expectOne(`${baseUrl}/${ticketId}/status`);
      req.flush('Not Found', { status: 404, statusText: 'Ticket not found' });

      try {
        await promise;
      } catch (error: any) {
        expect(error.status).toBe(404);
      }
    });
  });
});
