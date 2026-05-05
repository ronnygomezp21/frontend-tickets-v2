Listo. Ahora necesito configurar la capa de datos basada en un contrato API. Te pasaré los mocks en JSON al final de este mensaje. Primero, genérame las interfaces de TypeScript ( Profile, Module, Option, ProfileOption, User, Ticket, Comment, Assignment) estrictamente tipadas según el JSON. Segundo, crea el esqueleto del TicketService usando el nuevo provideHttpClient. Tercero, genérame un Functional Interceptor que intercepte las peticiones y me retorne los mocks para poder maquetar sin depender del backend. No me des explicaciones de contexto, solo el código. Aquí están los mocks: 

## Request / Response (Contrato de API Mocks)

Este documento define estrictamente los contratos de los endpoints para que el equipo de Frontend pueda construir y configurar sus servicios simulados (mocks) empleando la misma estructura, tipos de datos y códigos HTTP que retornará el backend final.

---

### 1. Entidad: Auth (Autenticación)

#### 1.1 Iniciar Sesión (Login)
1. **Método HTTP y Ruta:** `POST /api/auth/login`
2. **Descripción:** Valida credenciales de usuario y retorna un JWT.
3. **Headers requeridos:**
   ```http
   Content-Type: application/json
   ```
4. **Request Body:**
   ```json
   {
     "email": "admin@empresa.com",
     "password": "Password123!"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": {
      "id": "2dbcf0e5-3c12-4be7-9de4-682108f51b20",
      "name": "ronny",
      "email": "ronnygomezp@gmail.com",
      "profile": {
        "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
        "name": "CLIENTE",
        "description": "Usuario final o cliente del sistema.",
        "options": [
          {
            "id": "e073c14e-a575-453a-9d02-4cc6647f029d",
            "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
            "option_id": "ff722058-fb70-498b-b25b-0363373f785c",
            "option": {
              "id": "ff722058-fb70-498b-b25b-0363373f785c",
              "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
              "name": "crear ticket (cliente)",
              "path": "/ticket",
              "icon": "ticket"
            }
          },
          {
            "id": "d4fdcaab-8b19-4955-8a77-a09de7c3a15a",
            "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
            "option_id": "70849101-9460-40c0-97c1-5317be0199e1",
            "option": {
              "id": "70849101-9460-40c0-97c1-5317be0199e1",
              "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
              "name": "agregar mensaje",
              "path": "/comment",
              "icon": "comment"
            }
          }
        ]
      },
      "token": "eyJhbGciOiJIUz......."
    }
   }
   ```
6. **Response Body (Error común - 401 Unauthorized):**
   ```json
   {
     "statusCode": 401,
     "message": "Credenciales inválidas",
     "data": null
   }
   ```

#### 1.2 Registrar Usuario
1. **Método HTTP y Ruta:** `POST /api/auth/register`
2. **Descripción:** Crea un nuevo usuario y devuelve sus datos con un token inicial.
3. **Headers requeridos:**
   ```http
   Content-Type: application/json
   ```
4. **Request Body:**
   ```json
   {
     "name": "Nuevo Usuario",
     "email": "nuevo@empresa.com",
     "password": "Password123!"
   }
   ```
5. **Response Body (Éxito - 201 Created):**
   ```json
   {
     "statusCode": 201,
     "message": "Operación exitosa",
     "data": {
      "id": "c4bda8af-f553-4dee-8dfa-5a1fe7c084f3",
      "name": "Admin",
      "email": "admin@gmvail.com",
      "profile": {
        "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
        "name": "CLIENTE",
        "description": "Usuario final o cliente del sistema."
      }
    }
   }
   ```
6. **Response Body (Error común - 400 Bad Request):**
   ```json
   {
     "statusCode": 400,
     "message": "El correo electrónico ya se encuentra registrado",
     "data": null
   }
   ```

---

### 2. Entidad: Perfiles (`Profile`)

#### 2.1 Listar Perfiles
1. **Método HTTP y Ruta:** `GET /api/profiles/`
2. **Descripción:** Obtiene la lista completa de perfiles registrados en el sistema.
3. **Headers requeridos:**
   ```http
   Authorization: Bearer <token_jwt>
   ```
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
       {
         "id": "e4b9d8c2-1a3f-4b7c-9e2d-8f9a1b2c3d4e",
         "name": "Administrador",
         "description": "Acceso total al sistema de tickets"
       }
     ]
   }
   ```
6. **Response Body (Error común - 401 Unauthorized):**
   ```json
   {
     "statusCode": 401,
     "message": "Token de acceso no proporcionado o formato inválido",
     "data": null
   }
   ```

#### 2.2 Crear un Perfil
1. **Método HTTP y Ruta:** `POST /api/profiles/`
2. **Descripción:** Crea un nuevo perfil en el sistema.
3. **Headers requeridos:**
   ```http
   Authorization: Bearer <token_jwt>
   ```
4. **Request Body:**
   ```json
   {
     "name": "Agente Comercial",
     "description": "Perfil para ventas"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": {
       "id": "f5a6b7c8-9d0e-1f2a-3b4c-5d6e7f8a9b0c",
       "name": "Agente Comercial",
       "description": "Perfil para ventas"
     }
   }
   ```
6. **Response Body (Error común - 400 Bad Request):**
   ```json
   {
     "statusCode": 400,
     "message": "El nombre no puede estar vacío",
     "data": null
   }
   ```

#### 2.3 Obtener Perfil por ID
1. **Método HTTP y Ruta:** `GET /api/profiles/:id`
2. **Descripción:** Obtiene los detalles de un único perfil.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "f5a6b7c8-9d0e-1f2a-3b4c-5d6e7f8a9b0c",
        "name": "Agente Comercial",
        "description": "Perfil para ventas"
      }
    }
    ```
6. **Response Body (Error - 404 Not Found):**
   ```json
   {
     "statusCode": 404,
     "message": "Perfil no encontrado",
     "data": null
   }
   ```

#### 2.4 Actualizar Perfil
1. **Método HTTP y Ruta:** `PATCH /api/profiles/:id`
2. **Descripción:** Modifica la información de un perfil existente.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "description": "Actualización de perfil"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "f5a6b7c8-9d0e-1f2a-3b4c-5d6e7f8a9b0c",
        "name": "Admin Global",
        "description": "Perfil para ventas"
      }
    }
    ```
6. **Response Body (Error - 404 Not Found):**
    ```json
    {
      "statusCode": 404,
      "message": "Perfil no encontrado",
      "data": null
    }
    ```

#### 2.5 Eliminar Perfil
1. **Método HTTP y Ruta:** `DELETE /api/profiles/:id`
2. **Descripción:** Elimina un perfil.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": null
   }
   ```

---

### 3. Entidad: Módulos (`Module`)

#### 3.1 Listar Módulos
1. **Método HTTP y Ruta:** `GET /api/modules/`
2. **Descripción:** Obtiene los módulos registrados (ej. Módulo de Usuarios, Tickets).
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
       {
         "id": "m1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
         "name": "Módulo de Tickets",
         "description": "Gestión central de requerimientos",
         "active": true
       }
     ]
   }
   ```

#### 3.2 Crear Módulo
1. **Método HTTP y Ruta:** `POST /api/modules/`
2. **Descripción:** Crea un nuevo módulo.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "name": "Ventas",
     "description": "Desc"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
        "name": "Ventas",
        "description": "Desc",
        "active": true
      }
    }
    ```

#### 3.3 Obtener por ID
1. **Método HTTP y Ruta:** `GET /api/modules/:id`
2. **Descripción:** Obtiene los detalles de un único módulo.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
        "name": "Ventas",
        "description": "Desc",
        "active": true
      }
    }
    ```

#### 3.4 Actualizar Módulo
1. **Método HTTP y Ruta:** `PATCH /api/modules/:id`
2. **Descripción:** Modifica la información de un módulo existente.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "active": false
   }
   ```
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
        "name": "Ventas",
        "description": "Desc",
        "active": false
      }
    }
    ```

#### 3.5 Eliminar Módulo
1. **Método HTTP y Ruta:** `DELETE /api/modules/:id`
2. **Descripción:** Elimina un módulo.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No aplica.
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": null
   }
   ```
6. **Response Body (Error - 404 Not Found):**
   ```json
   {
     "statusCode": 404,
     "message": "Módulo no encontrado",
     "data": null
   }
   ```
---

### 4. Entidad: Opciones (`Option`)

#### 4.1 Listar Opciones
1. **Método HTTP y Ruta:** `GET /api/options/`
2. **Descripción:** Obtiene las opciones de menú/funcionalidades atadas a un módulo.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:** No Aplica.
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
        {
          "id": "cda64b58-0693-48c5-ad6a-3eb14bc4763a",
          "profile_id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
          "option_id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
          "option": {
            "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
            "module_id": "0d087db9-b948-4d3c-8092-3ed864d16982",
            "name": "ver usuarios",
            "path": "/users",
            "icon": "users"
          },
          "profile": {
            "id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
            "name": "ADMIN",
            "description": "Administrador del sistema con acceso total."
          }
        },
        {
          "id": "a755cd62-7cf9-4c86-9beb-5e27afcfb7dd",
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "ff722058-fb70-498b-b25b-0363373f785c",
          "option": {
            "id": "ff722058-fb70-498b-b25b-0363373f785c",
            "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
            "name": "crear ticket (cliente)",
            "path": "/ticket",
            "icon": "ticket"
          },
          "profile": {
            "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
            "name": "CLIENTE",
            "description": "Usuario final o cliente del sistema."
          }
        }
     ]
   }
   ```

#### 4.2 Crear Opción
1. **Método HTTP y Ruta:** `POST /api/options/`
2. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
3. **Request Body:**
    ```json
    {
      "name": "Perfil",
      "description": "modulo de perfiles" ,
      "path": "/users",
      "icon": "default",
      "module_id": "5d8319de-e248-4fbb-89ab-42077806051d"
    }
    ```
4. **Response Body (Éxito - 200 OK):**
    ```json
    {
     "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "5b780c6b-efff-4af6-bcaf-1fa29e095d3c",
        "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
        "name": "Perfil",
        "path": "/users",
        "icon": "default"
      }
    }
    ```

#### 4.3 Actualizar Opción
1. **Método HTTP y Ruta:** `PATCH /api/options/:id`
2. **Descripción:** edita una opcion.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
    ```json
    {   
      "name": "Perfil",
      "description": "modulo de perfiles" ,
      "path": "/users",
      "icon": "default",
      "module_id": "5d8319de-e248-4fbb-89ab-42077806051d"
    } 
    ```
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "70849101-9460-40c0-97c1-5317be0199e1",
        "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
        "name": "agregar mensaje",
        "path": "/comment",
        "icon": "comment"
      }
    }
    ```

#### 4.4 Eliminar Opción
1. **Método HTTP y Ruta:** `DELETE /api/options/:id`
2. **Descripción:** Elimina una opcion.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body: No Aplica**
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": null
    }
    ```
---

### 5. Entidad: Asignación de Opciones (`ProfileOption`)

#### 5.1 Asignar Opción a un Perfil (Crear)
1. **Método HTTP y Ruta:** `POST /api/profile-options/`
2. **Descripción:** Relaciona un perfil con una opción (permiso/módulo).
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
    ```json
    {   
      "profileOptions":[
        {
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "ff722058-fb70-498b-b25b-0363373f785c"
        }, 
        {
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "70849101-9460-40c0-97c1-5317be0199e1"
        }
      ]
    } 
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": [
        {
          "id": "86595a3e-dc24-4553-9a49-abfe9d38ed61",
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "ff722058-fb70-498b-b25b-0363373f785c"
        },
        {
          "id": "1da5feef-f746-4413-a10c-d5f316b95475",
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "70849101-9460-40c0-97c1-5317be0199e1"
        }
      ]
    }
   ```

#### 5.2 Eliminar Asignación (Revocar permiso)
1. **Método HTTP y Ruta:** `DELETE /api/profile-options`
2. **Descripción:** Eliminacion de opciones de los perfiles.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
    ```json
    {
      "options":[
        "ceacbd72-f002-4fa4-a611-92601e2082a0",
        "71662387-bc9d-4783-8c20-61e3edb4b3ee"
      ]
    }
    ```
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": null
    }
    ```
#### 5.3 Listar todas las opciones por perfil
1. **Método HTTP y Ruta:** `GET /api/profile-options`
2. **Descripción:** listar todas las opciones asociadas a un perfil.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body: No Aplica**
5. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": [
        {
          "id": "cda64b58-0693-48c5-ad6a-3eb14bc4763a",
          "profile_id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
          "option_id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
          "option": {
            "id": "37de8038-e8fa-4fb1-bf6f-44f5a3c12cb4",
            "module_id": "0d087db9-b948-4d3c-8092-3ed864d16982",
            "name": "ver usuarios",
            "path": "/users",
            "icon": "users"
          },
          "profile": {
            "id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
            "name": "ADMIN",
            "description": "Administrador del sistema con acceso total."
          }
        },
        {
          "id": "a755cd62-7cf9-4c86-9beb-5e27afcfb7dd",
          "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "option_id": "ff722058-fb70-498b-b25b-0363373f785c",
          "option": {
            "id": "ff722058-fb70-498b-b25b-0363373f785c",
            "module_id": "5d8319de-e248-4fbb-89ab-42077806051d",
            "name": "crear ticket (cliente)",
            "path": "/ticket",
            "icon": "ticket"
          },
          "profile": {
            "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
            "name": "CLIENTE",
            "description": "Usuario final o cliente del sistema."
          }
        }
      ]
    }
    ```
---

### 6. Entidad: Usuarios (`User`)

#### 6.1 Listar Usuarios
1. **Método HTTP y Ruta:** `GET /api/users/`
2. **Descripción:** Obtiene los usuarios y su relación con perfiles.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body: No aplica.**
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
       {
        "id": "529b07a8-0e0d-4a24-9716-4f05e2c3e599",
        "name": "Admin",
        "email": "admin@gmail.com",
        "profile_id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
        "profile": {
          "id": "106a3562-54c3-4a06-8e3e-0c8c7f876d02",
          "name": "ADMIN",
          "description": "Administrador del sistema con acceso total.",
          "created_at": "2026-04-30T06:46:27.987Z",
          "updated_at": "2026-04-30T06:46:27.987Z"
        },
        "created_at": "2026-05-02T09:23:35.580Z",
        "updated_at": "2026-05-02T09:23:35.580Z"
      },
      {
        "id": "e2c36253-e838-4864-9cec-e8c53131f191",
        "name": "soporte",
        "email": "soporte@gmail.com",
        "profile_id": "36377641-d6ca-477d-9786-0552cd16f8da",
        "profile": {
          "id": "36377641-d6ca-477d-9786-0552cd16f8da",
          "name": "SOPORTE",
          "description": "Personal de soporte para gestión de tickets.",
          "created_at": "2026-04-30T06:46:28.050Z",
          "updated_at": "2026-04-30T06:46:28.050Z"
        },
        "created_at": "2026-05-01T06:15:22.878Z",
        "updated_at": "2026-05-01T06:15:22.878Z"
      }
     ]
   }
   ```

#### 6.2 Crear Usuario
1. **Método HTTP y Ruta:** `POST /api/users/`
2. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
3. **Request Body:** 
    ```json
      {
        "name": "user test",
        "email": "test@empresa.com",
        "password": "Password123!",
        "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff"
      }
    ```
4. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "848e0c91-68eb-4f38-a1b1-e0b61a5e37f8",
        "name": "user test",
        "email": "test@empresa.com",
        "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
        "created_at": "2026-05-04T05:05:32.560Z",
        "updated_at": "2026-05-04T05:05:32.560Z"
      }
    }
    ```
5. **Response Body (Error - 404 Bad Request):**
    ```json
    {
      "statusCode": 400,
      "message": "El correo electrónico ya se encuentra registrado",
      "data": null
    }
    ```

#### 6.3 Actualizar Usuario
1. **Método HTTP y Ruta:** `PATCH /api/users/:id`
2. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
3. **Request Body:**
    ```json
    {
      "name": "user editado",
      "email": "test@empresa.com",
      "password": "Password123!",
      "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff"
    }
    ```
4. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": {
        "id": "848e0c91-68eb-4f38-a1b1-e0b61a5e37f8",
        "name": "user editado",
        "email": "test@empresa.com",
        "password": "Password123!",
        "profile_id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
        "profile": {
          "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
          "name": "CLIENTE",
          "description": "Usuario final o cliente del sistema.",
          "created_at": "2026-04-30T06:46:28.060Z",
          "updated_at": "2026-05-03T07:51:17.407Z"
        },
        "created_at": "2026-05-04T05:05:32.560Z",
        "updated_at": "2026-05-04T05:06:05.453Z"
      }
    }
    ```

#### 6.4 Eliminar Usuario
1. **Método HTTP y Ruta:** `DELETE /api/users/:id`
2. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
3. **Request Body: No aplica.**
4. **Response Body (Éxito - 200 OK):**
    ```json
    {
      "statusCode": 200,
      "message": "Operación exitosa",
      "data": null
    }
    ```
6. **Response Body (Error - 404 Not Found):**
    ```json
    {
      "statusCode": 404,
      "message": "Usuario no encontrado",
      "data": null
    }
    ```

---

### 7. Entidad: Tickets (`Ticket`)

#### 7.1 Listar Tickets
1. **Método HTTP y Ruta:** `GET /api/tickets/`
2. **Descripción:** Bandeja de entrada de tickets.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
        {
          "id": "32b6d04e-4add-4d38-8f93-ad6ff19ff331",
          "title": "Monitor con pantalla parpadeando",
          "description": "El monitor no funciona.",
          "status": "IN_PROGRESS",
          "priority": "MEDIUM",
          "user": {
            "name": "ronny"
          },
          "assignee": {
            "id": "e2c36253-e838-4864-9cec-e8c53131f191",
            "name": "soporte"
          }
        },
        {
          "id": "f85f7425-484c-44b6-aac7-7d7555e1f5af",
          "title": "Monitor con pantalla parpadeando",
          "description": "El monitor no funciona.",
          "status": "OPEN",
          "priority": "MEDIUM",
          "user": {
            "name": "ronny"
          },
          "assignee": null
        }
     ]
   }
   ```

#### 7.2 Crear Ticket
1. **Método HTTP y Ruta:** `POST /api/tickets/`
2. **Descripción:** Crea un nuevo ticket.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "title": "Fallo en servidor web",
     "description": "El servidor está arrojando error 500",
     "priority": "HIGH", //LOW, MEDIUM o HIGH
     "user_id": "2dbcf0e5-3c12-4be7-9de4-682108f51b20"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": {
       "id": "8c3b54a9-85ff-42c9-bbeb-3697432e985d",
       "title": "Monitor con pantalla parpadeando",
       "description": "El monitor hoy que lo encendi presento la falla de estar papadeando muy seguido.",
       "status": "OPEN",
       "priority": "MEDIUM",
       "user_id": "2dbcf0e5-3c12-4be7-9de4-682108f51b20",
       "assigned_to": null,
       "created_at": "2026-05-03T09:48:01.131Z",
       "updated_at": "2026-05-03T09:48:01.131Z"
     }
   }
   ```
6. **Response Body (Error - 400 Bad Request):**
   ```json
   {
     "statusCode": 400,
     "message": "La prioridad es obligatoria y debe ser LOW, MEDIUM o HIGH",
     "data": null
   }
   ```

#### 7.3 Actualizar Ticket (Cambio de estado o asignación) - (Accion de Perfil SOPORTE)
1. **Método HTTP y Ruta:** `PATCH /api/tickets/:id/status`
2. **Descripción:** Actualiza el estado de un ticket.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "status": "IN_PROGRESS", //IN_PROGRESS, RESOLVED, REJECTED
   }
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
    "statusCode": 200,
    "message": "Operación exitosa",
    "data": {
      "id": "32b6d04e-4add-4d38-8f93-ad6ff19ff331",
      "status": "IN_PROGRESS",
      "updated_at": "2026-05-02T09:13:43.924Z"
    }
   }
   ```
6. **Response Body (Error - 404 Not Found):**
   ```json
    {
      "statusCode": 404,
      "message": "Ticket no encontrado",
      "data": null
    }
   ```
---

### 8. Entidad: Comentarios (`Comment`)

#### 8.1 Listar Comentarios por Ticket
1. **Método HTTP y Ruta:** `GET /api/comments/:id` *(Donde :id es el ID del TICKET)*
2. **Descripción:** Recupera la lista de comentarios asociados al ticket.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": [
        {
          "id": "5a408193-4580-4827-a7dd-4b6d960d7d1d",
          "content": "testest",
          "ticket_id": "32b6d04e-4add-4d38-8f93-ad6ff19ff331",
          "user": {
            "id": "2dbcf0e5-3c12-4be7-9de4-682108f51b20",
            "name": "ronny",
            "email": "ronnygomezp@gmail.com",
            "profile": {
              "id": "e47aa102-6374-41f6-ae26-e072a8de7dff",
              "name": "CLIENTE"
            }
          }
        }
     ]
   }
   ```

#### 8.2 Crear Comentario
1. **Método HTTP y Ruta:** `POST /api/comments/`
2. **Descripción:** Añade una respuesta a un ticket existente.
3. **Headers requeridos:** `Authorization: Bearer <token_jwt>`
4. **Request Body:**
   ```json
   {
     "content": "Reinicio del servidor programado.",
     "ticket_id": "t1a2b3c4-d5e6-7f8g-9h0i-1j2k3l4m5n6o"
   }
   ```
5. **Response Body (Éxito - 200 OK):**
   ```json
   {
     "statusCode": 200,
     "message": "Operación exitosa",
     "data": {
       "id": "c9a8b7c6-d5e4-3f2g-1h0i-9j8k7l6m5n4o",
       "content": "Reinicio del servidor programado.",
       "user_id": "u1a2b3c4-d5e6-7f8g-9h0i-1j2k3l4m5n6o",
       "ticket_id": "t1a2b3c4-d5e6-7f8g-9h0i-1j2k3l4m5n6o",
       "created_at": "2023-10-10T09:00:00.000Z"
     }
   }
   ```
6. **Response Body (Error - 404 Not Found):**
   ```json
   {
     "statusCode": 404,
     "message": "Ticket no encontrado",
     "data": null
   }
   ```
