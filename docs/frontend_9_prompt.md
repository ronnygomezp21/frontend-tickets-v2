ok ahora necesito que me generes el login y registro de usuarios, pero el cual tienes que seguir las siguientes indicaciones:

1) cuando el usuario se logue se tiene que guardar el token jwt en el localstorage, ademas de eso se tiene que guardar el perfil del usuario en el localstorage.
2) cuando el usuario cierre sesiion se tiene que eliminar del localstorage toda la informacion guardada.
3) los campos para registrar seran :
- Nombre: [TEXTO]
- Email: [EMAIL]
- Password: [PASSWORD]
- Confirmacion Password: [PASSWORD]
4) los campos para iniciar sesion seran :
- Email: [EMAIL]
- Password: [PASSWORD]
5) todo los campos tienen que ser validado segun el tipo de dato que se especifica.
6) cuando un usuario de perfil tipo "CLIENTE" inicie sesion se tiene que mostrar solo la opcion del menu "TICKETS" y cuando un usuario de perfil tipo "ADMINISTRADOR" o "TECNICO" inicie sesion se tiene que mostrar todas las opciones del menu.
7) para el perfil "CLIENTE" La opcion de "TICKETS" tiene que mostrar la lista de tickets creados por el usuario y la opcion de "CREAR TICKET" y este no debe ser igual al del PERFIL "ADMINISTRADOR" y "TECNICO".
8) El diseno UX sea un diseno minimalista uses colores neutros como azul y blanco, con un borde suave y redondeado.
9) Utiliza Tailwind CSS para el diseno y asegurate de que sea responsive.
10) usa los mock de auth para simular los servicios.

como recomendacion una vez creado todo esto puedes agregarle el token obtenido en el login a todas las peticiones del mocks, menos a la de auth/login y auth/register.