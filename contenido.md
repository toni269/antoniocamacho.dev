Textos de la web
Portada
Antonio Camacho Mira
Desarrollador frontend e ingeniero informático
Vue, Angular, TypeScript y Laravel. En Elche (Alicante), en remoto.
Me gusta entender cómo funcionan las cosas por dentro.
Ahora trabajo en el portal de una inmobiliaria internacional.
Puedes ver lo que he construido, leer cómo acabé aquí o escribirme.
[Foto: una con personalidad, como la de tu LinkedIn con la taza]
Tres proyectos
Cambiar todos los mapas en un mes
Había que reducir el coste de los mapas, así que cambiamos de proveedor en todo el frontend antes de agosto.
Las fotos y los vídeos de cada vivienda
Juntamos fotos, vídeos y recorridos en 360 grados en una galería, para que puedas ver cómo es la casa antes de ir.
Bloques de la marca dentro del listado de productos
La marca quería meter su propio contenido entre los resultados de búsqueda, y tenía que encajar con cualquier filtro.
También he trabajado en
• Un editor de páginas en React, hecho con Craft.js para una sección de financiación. Hacía falta una mano para llegar a la entrega, así que aprendí React desde cero, en cerca de un mes.
• Las piezas de la interfaz del portal inmobiliario: botones, cuadrículas, campos de formulario y una subida de archivos hecha a medida, para que todo tenga el mismo aspecto. Muchas están también en Storybook.
• La página de búsqueda de viviendas, renovada de arriba abajo y con filtros nuevos. Y, aparte, un cuadro de búsqueda con IA y pestañas configurables.
• Portadas regionales que cada socio de la inmobiliaria puede personalizar.
Mi historia
Cómo empezó
Mi abuelo me regaló un ordenador por mi primera comunión y yo lo rompía cada dos por tres, porque no sabía lo que hacía con él. Siempre había una forma de arreglarlo, pero yo no la entendía, así que me entró interés por saber cómo funcionaba por dentro.
Los estudios
De pequeño ya quería ir a la universidad, aunque por el camino largo: grado medio, superior y universidad, para especializarme en informática. Empecé por el grado medio de sistemas y redes, donde le cogí el gusto a Linux, y al principio también pensé en quedarme en la FP y trabajar en una tienda de ordenadores. Pero quería saber más. No me llegó la nota de corte para el superior, así que hice bachillerato y acabé estudiando Ingeniería Informática en la Universidad Miguel Hernández de Elche.
Me fue muy bien: saqué un 10 en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción. Durante la carrera también hice aplicaciones para las gafas HoloLens, pensadas para personas con problemas de visión después de un derrame cerebral. Tuve muy buenos profesores de diseño, web y accesibilidad, que me orientaron hacia el frontend.
La pandemia
Justo cuando iba a buscar trabajo llegó la pandemia, y aproveché esos meses para aprender frontend por mi cuenta.
En julio de 2020 entré en la empresa en la que sigo. Yo quería hacer frontend, pero empecé creando procesos de datos para un banco. Al año surgió la oportunidad de cambiar y la aproveché.
El frontend
Lo primero fue una web para contratar la luz, que ya estaba en marcha: la mantenía y le añadía pantallas. Después pasé a la tienda online de una gran marca de moda y perfumería, y de ahí al portal inmobiliario en el que estoy ahora. Hoy trabajo sobre todo con Vue, Angular y Laravel.
Cómo trabajo
Con el equipo
Siempre me ha atraído enseñar. Di extraescolares de informática y clases particulares a compañeros de la carrera, y en el grupo de estudio nos ayudábamos y recurrían a mí cuando tenían dudas.
Cuando la IA llegó a nuestro proyecto, me puse a estudiar el desarrollo asistido por IA con criterio, con especificaciones claras y reglas sobre qué hacer y qué no. Luego di varias clases online a mis compañeros para que todos pudiéramos aprovecharla. Y si alguien se atasca, busco cómo se hace y le echo una mano.
Con el cliente
También redacto especificaciones y preparo estimaciones. Si alguien del cliente ve algo raro en la web, lo miramos juntos, porque a veces es un error y otras es la caché que hace que la página vaya rápida. Busco la causa, la explico sin tecnicismos y acordamos qué hacer. Con los clientes, siempre en inglés.
Accesibilidad
No todo el mundo usa un ratón ni ve la pantalla igual, así que cuido la accesibilidad web. Me fijo en que todo se pueda usar con el teclado, en que siempre se vea dónde estás, en que los iconos tengan un nombre que pueda leer un lector de pantalla y en que los colores tengan contraste suficiente.
Lo que quiero ahora
Quiero seguir mejorando en frontend y que el equipo pueda acudir a mí cuando tenga dudas. También quiero aprender más backend.
Fuera del trabajo
Hago deporte todos los días y estoy estudiando para el B2 de inglés.
Contacto
Si quieres preguntarme algo, escríbeme. Estoy en Elche y trabajo en remoto.
[Botones: correo, LinkedIn y GitHub]
Correo
LinkedIn: https://www.linkedin.com/in/antonio-camacho-mira/
GitHub: https://github.com/toni269
Páginas de proyecto
Página 1. Cambiar todos los mapas en un mes
Migración de Mapbox a MapTiler
El problema. El portal inmobiliario usaba Mapbox para casi todo lo que tenía que ver con mapas: mostrar viviendas y oficinas, la agrupación de marcadores cercanos o convertir unas coordenadas en una dirección. Funcionaba bien, pero había que reducir el coste de los mapas.
El reto. Pasar todo el frontend a MapTiler en un mes, antes de agosto.
Lo que hicimos. Migramos los mapas, los marcadores y la búsqueda de direcciones a MapTiler. Un compañero de backend añadió además una caché de peticiones en el backend.
Mi parte. Me encargué de todo el frontend y también del estudio y la documentación. Adapté el SDK para que fuera más fácil de usar y creé interfaces y clases para poder añadir mapas, popups, clusters o marcadores sin complicaciones. La búsqueda de direcciones (geocodificación) estaba repetida en varias partes de la web, así que la reuní en un único servicio. También optimicé la carga de recursos y el dibujado de los mapas, con carga diferida (lazy loading) para que cada uno se cargue solo cuando se va a mostrar.
Lo más difícil. A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass, y todo eso era nuevo para nosotros.
El resultado. La migración salió en el mes previsto.
Tecnologías: MapTiler, Mapbox, Laravel, TypeScript y Sass.
Plazo: Un mes, antes de agosto
Página 2. Las fotos y los vídeos de cada vivienda
Galería multimedia para un portal inmobiliario
El problema. La ficha de una vivienda tiene muchos datos y muchas fotos, y quien la visita quiere saber rápido cómo es la casa antes de ir a verla.
El proyecto. Renovamos la ficha entera entre todo el equipo. Algunas viviendas tienen además un avatar creado con IA que las explica en vídeo.
Mi parte. Me encargué de la parte donde se ve la casa:
• La primera impresión: la cuadrícula de imágenes que aparece al entrar.
• La galería: un carrusel sincronizado, con uno grande y otro de miniaturas que se mueven a la vez. En el grande caben fotos, vídeos de YouTube y Vimeo, recorridos en 360 grados y el vídeo del avatar de IA.
• La vista en rejilla: para ver todas las imágenes de un vistazo y elegir.
• Compartir la casa: una ventana para enviar los datos por correo o por WhatsApp.
• El formulario de la propiedad.
El avatar. Si la vivienda tiene avatar, puedes abrirlo en una ventana que sale por la izquierda y moverla a donde quieras, para que te cuente la casa mientras sigues mirando.
Antes de publicar. También revisé y mejoré el código de mis compañeros para el despliegue.
Tecnologías: Laravel, Blade y Vue.
Página 3. Bloques de la marca dentro del listado de productos
Tienda online con Angular y SAP Spartacus
El problema. Una gran marca de moda y perfumería no quería que su listado de productos fuera solo una cuadrícula. Quería poder meter sus propios bloques entre los resultados de búsqueda.
El reto. Los resultados cambian con cada búsqueda y cada filtro, y los bloques tenían que encajar siempre.
Lo que hicimos. Entre todo el equipo desarrollamos la interfaz de la tienda, la preparamos para varios idiomas (internacionalización) e incluimos los vídeos cuidando el rendimiento. Cuando estuvo estable, seguimos con el mantenimiento.
Mi parte. Resolví ese listado de productos (PLP) y creé componentes que podían mostrar una imagen o un vídeo con su propio reproductor de vídeo. También trabajé en la ficha de producto (PDP), en las traducciones y en la incorporación de un método de pago para Brasil.
Después del lanzamiento. Ya en mantenimiento, refactorizamos código para simplificar cosas que se podían haber hecho mejor.
Tecnologías: Angular y SAP Spartacus.
Títulos y descripciones
Inicio
Antonio Camacho Mira | Desarrollador frontend Vue, Angular
Desarrollador frontend e ingeniero informático en Elche (Alicante), en remoto. Vue, Angular, TypeScript, Laravel y accesibilidad web.
Me gusta entender cómo funcionan las cosas por dentro. Aquí cuento mi historia y tres proyectos.
Mapas
Migración de Mapbox a MapTiler | Antonio Camacho Mira
Cómo migramos en un mes los mapas de un portal inmobiliario de Mapbox a MapTiler, con geocodificación, carga diferida y caché en el backend.
Había que reducir el coste de los mapas y cambiamos de proveedor en un mes.
Galería
Galería multimedia inmobiliaria | Antonio Camacho Mira
Galería multimedia de un portal inmobiliario en Vue y Laravel Blade: carrusel sincronizado, YouTube, Vimeo, recorridos 360° y avatar de IA.
Fotos, vídeos y recorridos en 360 grados para ver cómo es una casa antes de ir.
Tienda
Tienda online con Angular | Antonio Camacho Mira
Tienda online con Angular y SAP Spartacus: listado de productos (PLP) con contenido propio, ficha de producto, idiomas y pago para Brasil.
Cómo añadimos contenido customizable dentro del listado de productos de una marca.
Textos pequeños
Volver al inicio
Ir a contacto
Saltar al contenido
Página no encontrada
Esta página no existe. Revisa la dirección o vuelve al inicio.
Volver al inicio
Descripción de la foto
Antonio, con barba larga, señala la taza que tiene en la mano con cara divertida.
