# Sistema de Gestión de Tickets - Frontend

Este proyecto es una aplicación frontend desarrollada en **Angular 21** con un diseño premium. El sistema permite la gestión de tickets de soporte, incluyendo autenticación de usuarios y flujos de trabajo según el rol (Cliente o Soporte).

## 🚀 Requisitos Previos

Asegúrate de tener instalados los siguientes componentes:
*   [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
*   [Angular CLI](https://angular.io/cli) (Opcional, se puede usar a través de `npm`)

## 🛠️ Instalación

1. Clona o descarga este repositorio.
2. Navega a la carpeta del proyecto:
   ```bash
   cd frontend-tickets
   ```
3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```

## 💻 Ejecución del Proyecto

Para iniciar el servidor de desarrollo, ejecuta:
```bash
npm start
```
Luego, abre tu navegador en `http://localhost:4200/`. La aplicación incluye un **Mock Interceptor** que simula el backend, por lo que puedes probar todas las funcionalidades (Login, Registro, CRUD) sin necesidad de una base de datos real activa.

## 🧪 Pruebas Unitarias

Se han implementado pruebas unitarias exhaustivas utilizando **Karma** y **Jasmine**.

### Ejecutar Pruebas
Para ejecutar las pruebas una sola vez:
```bash
npm run test:coverage
```

### Ejecutar Pruebas con Watch Mode
Para ejecutar las pruebas en modo vigilancia (se ejecutan automáticamente al guardar cambios):
```bash
npm test
```

### Reporte de Cobertura (Coverage)
El proyecto está configurado para exigir un mínimo del **80% de cobertura**. Al ejecutar `npm test:coverage`, se generará automáticamente un reporte en la carpeta `coverage/`.

Actualmente, el proyecto cuenta con una cobertura superior al **98%**, abarcando:
*   Servicios de Autenticación y Tickets.
*   Componentes de Login, Registro y Dashboard.
*   Detalle y Creación de Tickets.

## 📂 Estructura del Proyecto

*   `src/app/core`: Servicios, modelos e interceptores
*   `src/app/features`: Componentes visuales organizados por módulos funcionales.
*   `src/app/layout`: Componentes estructurales como el Dashboard.


## 📝 Notas de Diseño

*   **Diseño**: Se utiliza un diseño moderno y responsive.

