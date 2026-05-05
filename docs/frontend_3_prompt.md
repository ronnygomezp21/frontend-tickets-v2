ok, en base a lo que hemos creado necesito que hagas el siguiente modulo de Tickets el cual quiero que el diseno UX sea un diseno
minimalista uses colores neutros como azul y blanco, con un borde suave y redondeado, la informacion de los tickets debe ser la siguiente: un titulo que diga "Tickets", seguido de un boton que diga "Crear Ticket", y una tabla que muestre la siguiente informacion:

id: [UUID]
title: [TITLE]
description: [DESCRIPTION]
status: [STATUS] // tiene que ser un badge de un color diferente OPEN=verde, IN_PROGRESS=amarillo, CLOSED=rojo, REJECTED=gris
priority: [PRIORITY] // tiene que ser un badge de un color diferente LOW=verde, MEDIUM=amarillo, HIGH=rojo
Usuarios: 
    solicitante: [NOMBRE DEL USUARIO]
    asignado: [NOMBRE DEL USUARIO] // VALIDAR QUE SI ESTA ASIGNADO A ALGUIEN SE MUESTRE SU NOMBRE, SI NO ES NULL
Acciones: [EDITAR, ELIMINAR] 

- al hacer clic en el boton de editar quiero que se abra un modal con un formulario para editar el ticket seleccionado, en este formulario necesito los siguientes campos:
status: [STATUS] // tiene que ser un select que muestre todo los estados

- al hacer clic en el boton de eliminar quiero que se abra un modal para confirmar la eliminacion del ticket, en este modal necesito los siguientes campos:

¿Estás seguro de eliminar el ticket 'titulo del ticket?'

- valida todo los campos para que no permitan vacios.
    
Utiliza Tailwind CSS para el diseno y asegurate de que sea responsive.

usa los mock de opciones para simular la informacion que se muestra en la tabla