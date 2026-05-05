ok, en base a lo que hemos creado necesito que hagas el siguiente modulo de modulos el cual quiero que el diseno UX sea un diseno
minimalista uses colores neutros como azul y blanco, con un borde suave y redondeado, la informacion de los modulos debe ser la siguiente: un titulo que diga "Modulos", seguido de un boton que diga "Crear Modulo", y una tabla que muestre la siguiente informacion:

id: [UUID]
Nombre: [NOMBRE]
Descripcion: [DESCRIPCION]
Activo: [true/false] // tiene que ser un badge que si esta activo sea de color verde y si esta inactivo sea de color rojo
Acciones: [EDITAR, ELIMINAR] 

- al hacer clic en el boton de agregar quiero que se abra un modal con un formulario para crear un nuevo modulo, en este formulario necesito los siguientes campos:
Nombre: [TEXTO]
Descripcion: [TEXTO]
Activo: [true/false]

- al hacer clic en el boton de editar quiero que se abra un modal con un formulario para editar el modulo seleccionado, en este formulario necesito los siguientes campos:
Nombre: [TEXTO]
Descripcion: [TEXTO]
Activo: [true/false]

- al hacer clic en el boton de eliminar quiero que se abra un modal para confirmar la eliminacion del modulo, en este modal necesito los siguientes campos:

¿Estás seguro de eliminar este modulo?
    
Utiliza Tailwind CSS para el diseno y asegurate de que sea responsive.

usa los mock de modulos para simular la informacion que se muestra en la tabla