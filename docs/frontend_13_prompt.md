ok ahora necesito crear las pruebas para mi servicio de AuthService, este servicio se encarga de hacer las peticiones HTTP para el login y registro de usuarios.

1) escribe el archivo llamado auth.service.spec.ts dentro de la carpeta src\app\features\auth\services\ y crea las pruebas para el servicio de auth.
2) usa HttpTestingController para mockear las peticiones HTTP.
3) tiene que haber una respuesta exitosa al loguearse, y debe guardar el token y el usuario en localStorage.
4) debe haber una respuesta de error si el login es fallido por credenciales incorrectas.
5) debe haber una respuesta exitosa al registrarse.
6) haz uso de los modelos que hemos creado para el tipo de dato de entrada.
7) asegurate de limpiar el localStorage antes de cada test.

como recomendacion sigue estas indicaciones aplicando inyeccion de dependencias correctamente para mentener el codigo limpio,
no necesito que me des contexto de lo solcitado.