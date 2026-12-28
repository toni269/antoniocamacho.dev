Textos de la web
Portada
Antonio Camacho Mira
Desarrollador frontend e ingeniero informático
Vue, Angular, TypeScript y Laravel. En Elche (Alicante), en remoto.
No me quedo tranquilo hasta entender cómo funciona algo.
Ahora trabajo en el portal de una inmobiliaria internacional.
Puedes ver lo que he construido, leer cómo acabé aquí o escribirme.
[Foto: una con personalidad, como la de tu LinkedIn con la taza]
Tres proyectos
Cambiar todos los mapas en un mes
Funcionaban bien, pero había que cambiar de proveedor en todo el frontend, y había que hacerlo antes de agosto.
Visitar una casa sin salir de la tuya
Fotos, vídeos y recorridos en 360 grados en una misma galería, para hacerte una idea antes de ir a verla.
Una tienda que cada marca puede componer
Un listado de productos que mezcla los resultados de búsqueda con contenido propio, sin que se note la costura.
También he trabajado en
• Un editor de páginas en React, hecho con Craft.js para una sección de financiación. Hacía falta una mano para llegar a la entrega, así que aprendí React desde cero, en cerca de un mes.
• Las piezas de la interfaz del portal inmobiliario: botones, cuadrículas, campos de formulario y una subida de archivos hecha a medida, para que todo tenga el mismo aspecto. Muchas están también en Storybook.
• La página de búsqueda de viviendas, renovada de arriba abajo y con filtros nuevos. Y, aparte, un cuadro de búsqueda con IA y pestañas configurables.
• Portadas regionales que cada socio de la inmobiliaria puede personalizar.
Mi historia
Un ordenador roto
Mi abuelo me regaló un ordenador por mi primera comunión. Yo lo rompía cada dos por tres, porque no sabía lo que hacía con él. Lo curioso es que siempre había una forma de arreglarlo, y yo no entendía cuál.
Para mí era una caja negra, y quise saber qué había dentro.
El camino largo
Empecé por un grado medio de sistemas y redes, donde le cogí el gusto a Linux. Quería seguir con el superior, pero no me llegó la nota de corte. Así que hice bachillerato y acabé en Ingeniería Informática, en la Universidad Miguel Hernández de Elche.
Fue el mejor desvío que pude tomar. Terminé con un 10 en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción. Por el camino desarrollé aplicaciones para las gafas HoloLens, pensadas para personas con problemas de visión tras un derrame cerebral.
Una pandemia de por medio
Cuando salí a buscar trabajo, llegó la pandemia. Pasé esos meses aprendiendo frontend por mi cuenta, para estar listo cuando todo volviera a moverse.
En julio de 2020 entré en la empresa en la que sigo hoy. Quería ser frontend, pero empecé creando procesos de datos para un banco. Un año después surgió la oportunidad de cambiar y no la dejé pasar.
Por fin, el frontend
Mi puerta de entrada fue una web para contratar la luz: ya estaba en marcha, y yo la mantenía y le añadía pantallas. Después llegó la tienda online de una gran marca de moda y perfumería. Y después, el portal inmobiliario en el que trabajo ahora.
Hoy trabajo sobre todo con Vue, Angular y Laravel. La caja negra ha cambiado, pero la curiosidad es la misma.
Cómo trabajo
Aprendo y después lo cuento
Cuando la IA llegó a nuestro proyecto, me puse a estudiar el desarrollo asistido por IA con criterio: con especificaciones claras y reglas que le digan qué hacer y qué no. Luego di varias clases online a mis compañeros para que todos pudiéramos aprovecharla.
Si alguien se atasca, busco cómo se hace y le echo una mano.
Hablo con el cliente
También redacto especificaciones y preparo estimaciones. Si alguien del cliente ve algo raro en la web, lo miramos juntos. A veces es un error y otras, la caché que hace que la página vaya rápida. Mi trabajo es encontrar la causa, explicarla sin tecnicismos y acordar qué hacer. Con los clientes, siempre en inglés.
Hago webs que pueda usar cualquiera
No todo el mundo navega con un ratón ni ve la pantalla igual. Por eso cuido la accesibilidad web: me fijo en que todo se pueda usar con el teclado y en que siempre se vea dónde estás. También en que los iconos tengan un nombre que un lector de pantalla pueda leer y en que los colores tengan contraste suficiente.
Son detalles que casi nadie nota cuando están bien, y que dejan a gente fuera cuando faltan.
Hacia dónde voy
Quiero seguir creciendo en frontend y convertirme en alguien a quien el equipo acuda cuando tenga dudas. Y aprender más backend por el camino, que la curiosidad no se me ha pasado.
Cuando cierro el portátil
Hago deporte todos los días y estudio para el B2 de inglés. Las dos cosas funcionan igual: un poco cada día.
¿Hablamos?
Si algo de esto te ha llamado la atención, escríbeme. Estoy en Elche y trabajo en remoto.
[Botones: correo, LinkedIn y GitHub]
Correo
LinkedIn: https://www.linkedin.com/in/antonio-camacho-mira/
GitHub: https://github.com/toni269
Páginas de proyecto
Página 1. Cambiar todos los mapas en un mes
Migración de Mapbox a MapTiler
El problema. El portal inmobiliario usaba Mapbox para casi todo lo que tenía que ver con mapas: mostrar viviendas y oficinas, la agrupación de marcadores cercanos o convertir unas coordenadas en una dirección. Funcionaba bien, pero había que cambiar de proveedor.
El reto. Pasar todo el frontend a MapTiler en un mes, antes de agosto.
Lo que hicimos. Migramos la visualización de los mapas, los marcadores y la búsqueda de direcciones. No nos quedamos en cambiar una herramienta por otra: también añadimos una caché de peticiones en el backend, que las intercepta para no repetir la misma consulta dos veces.
Mi parte. La búsqueda de direcciones (geocodificación) estaba repetida en varias partes de la web. La reuní en un único servicio, tanto para pasar de una dirección a un punto del mapa como al revés. También hice que cada mapa use carga diferida (lazy loading): solo se carga cuando se va a mostrar.
Lo más difícil. Los mapas no eran lo único que cambiaba. A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass, y para nosotros todo eso era nuevo. Era como cambiar las ruedas y el motor en el mismo viaje.
El resultado. La migración salió en el mes previsto.
Tecnologías: MapTiler, Mapbox, Laravel, TypeScript y Sass.
Plazo: Un mes, antes de agosto
Página 2. Visitar una casa sin salir de la tuya
Galería multimedia para un portal inmobiliario
El problema. La ficha de una vivienda tiene muchos datos y muchas fotos. Quien la visita quiere hacerse una idea rápida de cómo es la casa antes de ir a verla.
El proyecto. Entre todo el equipo renovamos la ficha entera. Algunas viviendas tienen además un avatar creado con IA que las explica en vídeo.
Mi parte. Me encargué de cómo se ve la casa:
• La primera impresión: la cuadrícula de imágenes que aparece al entrar.
• La galería: un carrusel sincronizado, con uno grande y otro de miniaturas que se mueven a la vez. En el grande caben fotos, vídeos de YouTube y Vimeo, recorridos en 360 grados y el vídeo del avatar de IA.
• La vista en rejilla: para ver todas las imágenes de un vistazo y elegir.
• Compartir la casa: una ventana para enviar los datos por correo o por WhatsApp.
• El formulario de la propiedad.
Un guía que te acompaña. Si la vivienda tiene avatar, puedes abrirlo en una ventana que aparece por el lado izquierdo y moverla a donde quieras. Así te cuenta cómo es la casa mientras sigues mirando.
Antes de publicar. También revisé y mejoré el código de mis compañeros para el despliegue.
Tecnologías: Laravel, Blade y Vue.
Página 3. Una tienda que cada marca puede componer
Tienda online con Angular y SAP Spartacus
El problema. Una gran marca de moda y perfumería quería que su listado de productos fuera algo más que una cuadrícula: poder intercalar sus propios bloques entre los resultados de búsqueda.
El reto. Los resultados cambian con cada búsqueda y cada filtro, así que los bloques tenían que encajar siempre, de forma dinámica.
Lo que hicimos. Entre todo el equipo desarrollamos la interfaz de la tienda, la preparamos para varios idiomas (internacionalización) e incluimos los vídeos cuidando el rendimiento. Cuando estuvo estable, seguimos con el mantenimiento.
Mi parte. Resolví ese listado de productos (PLP) y creé componentes que podían mostrar una imagen o un vídeo con su propio reproductor de vídeo. También trabajé en la ficha de producto (PDP), en las traducciones y en la incorporación de un método de pago para Brasil.
Después del lanzamiento. Ya en mantenimiento, refactorizamos código para dejar más simple lo que se podía haber hecho mejor.
Tecnologías: Angular y SAP Spartacus.
Títulos y descripciones
Inicio
Antonio Camacho Mira | Desarrollador frontend Vue, Angular
Desarrollador frontend e ingeniero informático en Elche (Alicante), en remoto. Vue, Angular, TypeScript, Laravel y accesibilidad web.
No me quedo tranquilo hasta entender cómo funciona algo. Mi historia y tres proyectos por dentro.
Mapas
Migración de Mapbox a MapTiler | Antonio Camacho Mira
Cómo migramos en un mes los mapas de un portal inmobiliario de Mapbox a MapTiler, con geocodificación, carga diferida y caché en el backend.
Había que cambiar de mapas en todo el frontend antes de agosto. Así lo hicimos.
Galería
Galería multimedia inmobiliaria | Antonio Camacho Mira
Galería multimedia de un portal inmobiliario en Vue y Laravel Blade: carrusel sincronizado, YouTube, Vimeo, recorridos 360° y avatar de IA.
Fotos, vídeos y recorridos en 360 grados, para hacerte una idea de la casa antes de ir a verla.
Tienda
Tienda online con Angular | Antonio Camacho Mira
Tienda online con Angular y SAP Spartacus: listado de productos (PLP) con contenido propio, ficha de producto, idiomas y pago para Brasil.
Un listado de productos que mezcla los resultados de búsqueda con contenido propio.
Textos pequeños
Volver al inicio
Ir a contacto
Saltar al contenido
Página no encontrada
He buscado por dentro y esta página no está. Revisa la dirección o vuelve al inicio.
Volver al inicio
Descripción de la foto
Antonio, con barba larga, señala la taza que tiene en la mano con cara divertida.
