ok, en base a lo que hemos creado necesito que hagas el siguiente modulo de Opciones el cual quiero que el diseno UX sea un diseno
minimalista uses colores neutros como azul y blanco, con un borde suave y redondeado, la informacion de las opciones debe ser la siguiente: un titulo que diga "Opciones", seguido de un boton que diga "Crear Opcion", y una tabla que muestre la siguiente informacion:

id: [UUID]
name: [NAME]
path: [PATH]
icon: [ICON]
modulo: [NOMBRE DEL MODULO] 
Acciones: [EDITAR, ELIMINAR] 

- al hacer clic en el boton de agregar quiero que se abra un modal con un formulario para crear una nueva opcion, en este formulario necesito los siguientes campos:
nombre: [NAME]
path: [PATH]
icon: [ICON]
modulo: tiene que ser un select que muestre todo los modulos llamando al servicio de modulos (cuando se seleccione se tiene que enviar el
uuid con el nombre module_id)

- al hacer clic en el boton de editar quiero que se abra un modal con un formulario para editar el modulo seleccionado, en este formulario necesito los siguientes campos:
nombre: [NAME]
path: [PATH]
icon: [ICON]
modulo: tiene que ser un select que muestre todo los modulos llamando al servicio de modulos (cuando se seleccione se tiene que enviar el
uuid con el nombre module_id)

- al hacer clic en el boton de eliminar quiero que se abra un modal para confirmar la eliminacion de la opcion, en este modal necesito los siguientes campos:

¿Estás seguro de eliminar la opcion 'nombre de la opcion?'

- valida todo los campos para que no permitan vacios.
    
Utiliza Tailwind CSS para el diseno y asegurate de que sea responsive.

usa los mock de opciones para simular la informacion que se muestra en la tabla