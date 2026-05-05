import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, delay } from 'rxjs';
import { ApiResponse } from '../../shared/models';

// ──────────────────────────────────────────────
// MOCK DATA
// ──────────────────────────────────────────────

const MOCK_PROFILES = [
  {
    id: '106a3562-54c3-4a06-8e3e-0c8c7f876d02',
    name: 'ADMIN',
    description: 'Administrador del sistema con acceso total.',
  },
  {
    id: '36377641-d6ca-477d-9786-0552cd16f8da',
    name: 'SOPORTE',
    description: 'Personal de soporte para gestión de tickets.',
  },
  {
    id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    name: 'CLIENTE',
    description: 'Usuario final o cliente del sistema.',
  },
];

const MOCK_MODULES = [
  {
    id: '5d8319de-e248-4fbb-89ab-42077806051d',
    name: 'Módulo de Tickets',
    description: 'Gestión central de requerimientos',
    active: true,
  },
  {
    id: '0d087db9-b948-4d3c-8092-3ed864d16982',
    name: 'Módulo de Usuarios',
    description: 'Gestión de usuarios del sistema',
    active: true,
  },
];

const MOCK_OPTIONS = [
  {
      "id": "70849101-9460-40c0-97c1-5317be0199e1",
      "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
      "name": "agregar mensaje",
      "path": "/comment",
      "icon": "comment",
      "module": {
        "id": "5d8319de-e248-4fbb-89ab-42077806051d",
        "name": "Ticket",
        "description": "modulo de tickets",
        "active": true
      }
    },
    {
      "id": "ff722058-fb70-498b-b25b-0363373f785c",
      "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
      "name": "crear ticket (cliente)",
      "path": "/ticket",
      "icon": "ticket",
      "module": {
        "id": "5d8319de-e248-4fbb-89ab-42077806051d",
        "name": "Ticket",
        "description": "modulo de tickets",
        "active": true
      }
    },
    {
      "id": "cada73a1-78a7-48ca-a3cd-189ea09ab133",
      "module_id": "0d087db9-b948-4d3c-8092-3ed864d16982",
      "name": "editar usuario",
      "path": "/user/edit",
      "icon": "edit",
      "module": {
        "id": "0d087db9-b948-4d3c-8092-3ed864d16982",
        "name": "Usuarios",
        "description": "modulo de usuarios",
        "active": true
      }
    },
    {
      "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
      "module_id": "0d087db9-b948-4d3c-8092-3ed864d16982",
      "name": "ver usuarios",
      "path": "/users",
      "icon": "users",
      "module": {
        "id": "0d087db9-b948-4d3c-8092-3ed864d16982",
        "name": "Usuarios",
        "description": "modulo de usuarios",
        "active": true
      }
    }
];

const MOCK_PROFILE_OPTIONS = [
  {
    id: 'cda64b58-0693-48c5-ad6a-3eb14bc4763a',
    profile_id: '106a3562-54c3-4a06-8e3e-0c8c7f876d02',
    option_id: '37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4',
    option: {
      id: '37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4',
      module_id: '0d087db9-b948-4d3c-8092-3ed864d16982',
      name: 'ver usuarios',
      path: '/users',
      icon: 'users',
    },
    profile: {
      id: '106a3562-54c3-4a06-8e3e-0c8c7f876d02',
      name: 'ADMIN',
      description: 'Administrador del sistema con acceso total.',
    },
  },
  {
    id: 'a755cd62-7cf9-4c86-9beb-5e27afcfb7dd',
    profile_id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    option_id: 'ff722058-fb70-498b-b25b-0363373f785c',
    option: {
      id: 'ff722058-fb70-498b-b25b-0363373f785c',
      module_id: '5d8319de-e248-4fbb-89ab-42077806051d',
      name: 'crear ticket (cliente)',
      path: '/ticket',
      icon: 'ticket',
    },
    profile: {
      id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
      name: 'CLIENTE',
      description: 'Usuario final o cliente del sistema.',
    },
  },
  {
    id: 'e073c14e-a575-453a-9d02-4cc6647f029d',
    profile_id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    option_id: 'ff722058-fb70-498b-b25b-0363373f785c',
    option: {
      id: 'ff722058-fb70-498b-b25b-0363373f785c',
      module_id: '5d8319de-e248-4fbb-89ab-42077806051d',
      name: 'crear ticket (cliente)',
      path: '/ticket',
      icon: 'ticket',
    },
  },
  {
    id: 'd4fdcaab-8b19-4955-8a77-a09de7c3a15a',
    profile_id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    option_id: '70849101-9460-40c0-97c1-5317be0199e1',
    option: {
      id: '70849101-9460-40c0-97c1-5317be0199e1',
      module_id: '5d8319de-e248-4fbb-89ab-42077806051d',
      name: 'agregar mensaje',
      path: '/comment',
      icon: 'comment',
    },
  },
];

const MOCK_USERS = [
  {
    id: '529b07a8-0e0d-4a24-9716-4f05e2c3e599',
    name: 'Admin',
    email: 'admin@gmail.com',
    profile_id: '106a3562-54c3-4a06-8e3e-0c8c7f876d02',
    profile: {
      id: '106a3562-54c3-4a06-8e3e-0c8c7f876d02',
      name: 'ADMIN',
      description: 'Administrador del sistema con acceso total.',
      created_at: '2026-04-30T06:46:27.987Z',
      updated_at: '2026-04-30T06:46:27.987Z',
    },
    created_at: '2026-05-02T09:23:35.580Z',
    updated_at: '2026-05-02T09:23:35.580Z',
  },
  {
    id: 'e2c36253-e838-4864-9cec-e8c53131f191',
    name: 'soporte',
    email: 'soporte@gmail.com',
    profile_id: '36377641-d6ca-477d-9786-0552cd16f8da',
    profile: {
      id: '36377641-d6ca-477d-9786-0552cd16f8da',
      name: 'SOPORTE',
      description: 'Personal de soporte para gestión de tickets.',
      created_at: '2026-04-30T06:46:28.050Z',
      updated_at: '2026-04-30T06:46:28.050Z',
    },
    created_at: '2026-05-01T06:15:22.878Z',
    updated_at: '2026-05-01T06:15:22.878Z',
  },
  {
    id: '2dbcf0e5-3c12-4be7-9de4-682108f51b20',
    name: 'ronny',
    email: 'ronnygomezp@gmail.com',
    profile_id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    profile: {
      id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
      name: 'CLIENTE',
      description: 'Usuario final o cliente del sistema.',
      created_at: '2026-04-30T06:46:28.060Z',
      updated_at: '2026-05-03T07:51:17.407Z',
    },
    created_at: '2026-05-01T06:15:22.878Z',
    updated_at: '2026-05-01T06:15:22.878Z',
  },
];

const MOCK_TICKETS = [
  {
    id: '32b6d04e-4add-4d38-8f93-ad6ff19ff331',
    title: 'Monitor con pantalla parpadeando',
    description: 'El monitor no funciona.',
    status: 'IN_PROGRESS',
    priority: 'MEDIUM',
    user: { name: 'ronny' },
    assignee: { id: 'e2c36253-e838-4864-9cec-e8c53131f191', name: 'soporte' },
  },
  {
    id: 'f85f7425-484c-44b6-aac7-7d7555e1f5af',
    title: 'Monitor con pantalla parpadeando',
    description: 'El monitor no funciona.',
    status: 'OPEN',
    priority: 'MEDIUM',
    user: { name: 'ronny' },
    assignee: null,
  },
];

const MOCK_COMMENTS = [
  {
    id: '5a408193-4580-4827-a7dd-4b6d960d7d1d',
    content: 'testest',
    ticket_id: '32b6d04e-4add-4d38-8f93-ad6ff19ff331',
    user: {
      id: '2dbcf0e5-3c12-4be7-9de4-682108f51b20',
      name: 'ronny',
      email: 'ronnygomezp@gmail.com',
      profile: {
        id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
        name: 'CLIENTE',
      },
    },
  },
];

const MOCK_LOGIN_RESPONSE = {
  id: '2dbcf0e5-3c12-4be7-9de4-682108f51b20',
  name: 'ronny',
  email: 'ronnygomezp@gmail.com',
  profile: {
    id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
    name: 'CLIENTE',
    description: 'Usuario final o cliente del sistema.',
    options: [
      MOCK_PROFILE_OPTIONS[2],
      MOCK_PROFILE_OPTIONS[3],
    ],
  },
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-token-for-development',
};

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────

function ok<T>(data: T): ApiResponse<T> {
  return { statusCode: 200, message: 'Operación exitosa', data };
}

function created<T>(data: T): ApiResponse<T> {
  return { statusCode: 201, message: 'Operación exitosa', data };
}

function notFound(entity: string): ApiResponse<null> {
  return { statusCode: 404, message: `${entity} no encontrado`, data: null };
}

function badRequest(msg: string): ApiResponse<null> {
  return { statusCode: 400, message: msg, data: null };
}

function respond<T>(body: ApiResponse<T>, status = 200) {
  return of(new HttpResponse({ status, body })).pipe(delay(300));
}

function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function extractIdFromUrl(url: string): string | null {
  const segments = url.split('/').filter(Boolean);
  const last = segments[segments.length - 1];
  // UUID pattern
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(last)) {
    return last;
  }
  return null;
}

function now(): string {
  return new Date().toISOString();
}

// ──────────────────────────────────────────────
// INTERCEPTOR
// ──────────────────────────────────────────────

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const { url, method, body } = req;

  if (url.includes('/api/auth/login') && method === 'POST') {
    const b = body as any;
    
    // Si es el email de soporte, devolvemos el usuario de soporte del mock
    if (b.email === 'soporte@gmail.com') {
      const soporteUser = MOCK_USERS[1]; // El usuario 'soporte'
      return respond(ok({
        ...soporteUser,
        token: 'mock-token-soporte'
      }));
    }

    if (b.email === 'admin@gmail.com') {
      const adminUser = MOCK_USERS[0]; // El usuario 'Admin'
      return respond(ok({
        ...adminUser,
        token: 'mock-token-admin'
      }));
    }

    // Por defecto devolvemos al cliente 'ronny'
    return respond(ok(MOCK_LOGIN_RESPONSE));
  }

  if (url.includes('/api/auth/register') && method === 'POST') {
    const b = body as any;
    return respond(
      created({
        id: uuid(),
        name: b?.name ?? 'Nuevo Usuario',
        email: b?.email ?? 'nuevo@empresa.com',
        profile: {
          id: 'e47aa102-6374-41f6-ae26-e072a8de7dff',
          name: 'CLIENTE',
          description: 'Usuario final o cliente del sistema.',
        },
      }),
      201
    );
  }

  // ── PROFILES ─────────────────────────────
  if (url.match(/\/api\/profiles\/?$/) && method === 'GET') {
    return respond(ok(MOCK_PROFILES));
  }

  if (url.match(/\/api\/profiles\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        name: b?.name ?? '',
        description: b?.description ?? '',
      })
    );
  }

  if (url.match(/\/api\/profiles\/[^/]+$/) && method === 'GET') {
    const id = extractIdFromUrl(url);
    const profile = MOCK_PROFILES.find(p => p.id === id);
    return profile ? respond(ok(profile)) : respond(notFound('Perfil'), 404);
  }

  if (url.match(/\/api\/profiles\/[^/]+$/) && method === 'PATCH') {
    const id = extractIdFromUrl(url);
    const profile = MOCK_PROFILES.find(p => p.id === id);
    if (!profile) return respond(notFound('Perfil'), 404);
    const b = body as any;
    return respond(ok({ ...profile, ...b }));
  }

  if (url.match(/\/api\/profiles\/[^/]+$/) && method === 'DELETE') {
    return respond(ok(null));
  }

  // ── MODULES ──────────────────────────────
  if (url.match(/\/api\/modules\/?$/) && method === 'GET') {
    return respond(ok(MOCK_MODULES));
  }

  if (url.match(/\/api\/modules\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        name: b?.name ?? '',
        description: b?.description ?? '',
        active: true,
      })
    );
  }

  if (url.match(/\/api\/modules\/[^/]+$/) && method === 'GET') {
    const id = extractIdFromUrl(url);
    const mod = MOCK_MODULES.find(m => m.id === id);
    return mod ? respond(ok(mod)) : respond(notFound('Módulo'), 404);
  }

  if (url.match(/\/api\/modules\/[^/]+$/) && method === 'PATCH') {
    const id = extractIdFromUrl(url);
    const mod = MOCK_MODULES.find(m => m.id === id);
    if (!mod) return respond(notFound('Módulo'), 404);
    const b = body as any;
    return respond(ok({ ...mod, ...b }));
  }

  if (url.match(/\/api\/modules\/[^/]+$/) && method === 'DELETE') {
    return respond(ok(null));
  }

  // ── OPTIONS ──────────────────────────────
  if (url.match(/\/api\/options\/?$/) && method === 'GET') {
    return respond(ok(MOCK_OPTIONS));
  }

  if (url.match(/\/api\/options\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        module_id: b?.module_id ?? '',
        name: b?.name ?? '',
        path: b?.path ?? '',
        icon: b?.icon ?? 'default',
      })
    );
  }

  if (url.match(/\/api\/options\/[^/]+$/) && method === 'PATCH') {
    const id = extractIdFromUrl(url);
    const opt = MOCK_OPTIONS.find(o => o.id === id);
    if (!opt) return respond(notFound('Opción'), 404);
    const b = body as any;
    return respond(ok({ ...opt, ...b }));
  }

  if (url.match(/\/api\/options\/[^/]+$/) && method === 'DELETE') {
    return respond(ok(null));
  }

  // ── PROFILE OPTIONS ──────────────────────
  if (url.match(/\/api\/profile-options\/?$/) && method === 'GET') {
    return respond(ok(MOCK_PROFILE_OPTIONS));
  }

  if (url.match(/\/api\/profile-options\/?$/) && method === 'POST') {
    const b = body as any;
    const items = (b?.profileOptions ?? []).map((po: any) => ({
      id: uuid(),
      profile_id: po.profile_id,
      option_id: po.option_id,
    }));
    return respond(ok(items));
  }

  if (url.match(/\/api\/profile-options\/?$/) && method === 'DELETE') {
    return respond(ok(null));
  }

  // ── USERS ────────────────────────────────
  if (url.match(/\/api\/users\/?$/) && method === 'GET') {
    return respond(ok(MOCK_USERS));
  }

  if (url.match(/\/api\/users\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        name: b?.name ?? '',
        email: b?.email ?? '',
        profile_id: b?.profile_id ?? '',
        created_at: now(),
        updated_at: now(),
      })
    );
  }

  if (url.match(/\/api\/users\/[^/]+$/) && method === 'PATCH') {
    const id = extractIdFromUrl(url);
    const user = MOCK_USERS.find(u => u.id === id);
    if (!user) return respond(notFound('Usuario'), 404);
    const b = body as any;
    return respond(ok({ ...user, ...b, updated_at: now() }));
  }

  if (url.match(/\/api\/users\/[^/]+$/) && method === 'DELETE') {
    return respond(ok(null));
  }

  // ── TICKETS ──────────────────────────────
  if (url.match(/\/api\/tickets\/?$/) && method === 'GET') {
    return respond(ok(MOCK_TICKETS));
  }

  if (url.match(/\/api\/tickets\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        title: b?.title ?? '',
        description: b?.description ?? '',
        status: 'OPEN',
        priority: b?.priority ?? 'MEDIUM',
        user_id: b?.user_id ?? '',
        assigned_to: null,
        created_at: now(),
        updated_at: now(),
      })
    );
  }

  if (url.match(/\/api\/tickets\/[^/]+\/status$/) && method === 'PATCH') {
    const segments = url.split('/').filter(Boolean);
    const ticketId = segments[segments.length - 2];
    const b = body as any;
    return respond(
      ok({
        id: ticketId,
        status: b?.status ?? 'IN_PROGRESS',
        updated_at: now(),
      })
    );
  }

  // ── COMMENTS ─────────────────────────────
  if (url.match(/\/api\/comments\/[^/]+$/) && method === 'GET') {
    return respond(ok(MOCK_COMMENTS));
  }

  if (url.match(/\/api\/comments\/?$/) && method === 'POST') {
    const b = body as any;
    return respond(
      ok({
        id: uuid(),
        content: b?.content ?? '',
        user_id: '2dbcf0e5-3c12-4be7-9de4-682108f51b20',
        ticket_id: b?.ticket_id ?? '',
        created_at: now(),
      })
    );
  }

  // ── FALLTHROUGH ──────────────────────────
  return next(req);
};
