Textos de la web
Portada
[Cabecera]
Antonio Camacho Mira
Proyectos
Por mi cuenta
Cómo trabajo
Mi historia
Contacto
Menú
[Presentación]
Hola, soy Antonio. Llevo más de seis años en software, los últimos cinco haciendo frontend.
Ahora trabajo en el portal de una inmobiliaria internacional, con Vue, Laravel y TypeScript. Antes, en la tienda de una gran marca de moda y perfumería, con Angular.
Soy ingeniero informático. Me gusta entender cómo funcionan las cosas por dentro, y que luego las pueda usar cualquiera.
Vivo en Elche (Alicante) y trabajo en remoto. Mira lo que he hecho o escríbeme.
[«Mira lo que he hecho» enlaza a Proyectos y «escríbeme» a Contacto]
[Foto, cuando la haya. Sin pie por ahora]
Tres cosas que he resuelto
No puedo enseñarte las pantallas de los clientes, así que he rehecho la idea de cada una en pequeño. Tócalas, también con el teclado.
Cambiar todos los mapas en un mes
Había que cambiar el proveedor de mapas en todo el portal antes de agosto, mientras pasábamos el código a TypeScript y a una arquitectura hexagonal.
Lo que hice: me encargué de todo el frontend. La búsqueda de direcciones estaba repetida en varias páginas y la reuní en un servicio. Cada mapa se carga solo cuando se va a ver.
MapTiler, Mapbox, Laravel, TypeScript y Sass
[Demostración de mapas]
Cómo estaba
Antes
Después
Una página con mapa
Otra página
Otra más
Y otra
Su propio código
Un solo servicio de direcciones
Un cambio de proveedor hay que hacerlo en cada página, una por una.
Un cambio se hace una vez y llega a todas las páginas.
Ver una casa antes de visitarla
Cada vivienda puede tener fotos, vídeos y recorridos en 360 grados. Había que juntarlo todo para que quien la visita sepa rápido cómo es la casa antes de ir.
Lo que hice: la cuadrícula de entrada, la galería con dos carruseles que se mueven a la vez, la vista en rejilla, el formulario y la ventana del avatar de IA que tienen algunas viviendas.
Laravel, Blade y Vue
[Demostración de galería]
Álbum de ejemplo
Anterior
Siguiente
Playa
Montaña
Mercado
Tren
Mirador
foto
vídeo
vista en 360 grados
Bloques de la marca entre los productos
La marca quería meter su propio contenido dentro del listado, y tenía que encajar con cualquier búsqueda y cualquier filtro.
Lo que hice: ese listado, y los componentes que muestran una imagen o un vídeo con su propio reproductor. También trabajé en la ficha de producto y en las traducciones.
Angular y SAP Spartacus
[Demostración de tienda]
Filtrar productos
Todo
Perfumes
Moda
Perfume floral
Bolso pequeño
Perfume cítrico
Vestido largo
Colonia fresca
Cinturón
Contenido de la marca
El bloque mantiene su sitio, aunque cambien los productos. Ahora hay {count}.
Y también
• Los componentes base del portal: botones, cuadrículas, formularios y una subida de archivos a medida. Muchos están en Storybook.
• La búsqueda de viviendas, con filtros nuevos, y un cuadro de búsqueda con IA.
• Un editor de páginas con Craft.js y React. Aprendí React desde cero, en cerca de un mes, para llegar a la entrega.
Por mi cuenta
Un lector de manga para una consola portátil
[Enlaza a https://github.com/toni269/goodluckos-manga-reader]
Lee capítulos sin conexión, los agrupa por serie y recuerda la página en la que te quedaste. Se maneja con los botones de la consola y está en español e inglés.
C, SDL2 y Linux
Esta web
[Enlaza a https://github.com/toni269/antoniocamacho.dev]
La hago con IA, a partir de especificaciones que escribo y reviso. Antes de publicar un cambio, unas pruebas la recorren en el navegador, buscan fallos de accesibilidad y miden lo que tarda en cargar. El código está abierto, por si quieres mirarlo.
Astro, TypeScript, Playwright y Spec Kit
Cómo trabajo
Aprendo algo y lo comparto
Cuando la IA llegó al proyecto, estudié el desarrollo asistido por IA, con especificaciones y reglas claras, y di varias clases online a mis compañeros. También reviso su código antes de publicar.
Hablo con el cliente, en inglés
Redacto especificaciones y preparo estimaciones. Si ven algo raro, busco la causa, la explico sin tecnicismos y acordamos qué hacer.
Cuido la accesibilidad web
Todo se usa con el teclado, siempre se ve dónde estás, los iconos tienen nombre y los colores, contraste. Esta página también se puede usar solo con el teclado.
Mi historia
2021 a hoy: Desarrollador frontend
2020 a 2021: Ingeniero de datos, en banca
2018 a 2019: Aplicaciones para HoloLens
2015 a 2019: Ingeniería Informática, Universidad Miguel Hernández de Elche
Mi abuelo me regaló un ordenador por mi primera comunión y yo lo rompía cada dos por tres. Siempre había una forma de arreglarlo, pero yo no la entendía, y quise saber cómo funcionaba por dentro.
Empecé por un grado medio, donde le cogí el gusto a Linux. No me llegó la nota para el superior, así que hice bachillerato y acabé en Ingeniería Informática. Saqué matrícula de honor en el trabajo final y fui el mejor estudiante de mi promoción.
Justo cuando iba a buscar trabajo llegó la pandemia, y aproveché para aprender frontend por mi cuenta. Entré en mi empresa haciendo procesos de datos para un banco y, en cuanto pude, me cambié a lo que quería hacer.
Fuera del trabajo hago deporte todos los días y estudio para el B2 de inglés.
[Contacto]
Escríbeme
Si quieres saber más de algún proyecto o tienes uno entre manos, cuéntamelo.
Correo: hello@antoniocamacho.dev
Copiar correo
Correo copiado.
LinkedIn: https://www.linkedin.com/in/antonio-camacho-mira/
GitHub: https://github.com/toni269
Páginas de proyecto
Página 1. Cambiar todos los mapas en un mes
Migración de Mapbox a MapTiler
Había que cambiar el proveedor de mapas en todo el frontend de un portal inmobiliario antes de agosto. Me encargué de esa parte, desde el estudio hasta la documentación.
Cómo quedó
Entre las páginas y el proveedor hay ahora una capa nuestra. Las páginas le piden un mapa o una dirección, y es ella la que habla con MapTiler.
En el backend, un compañero añadió una caché de peticiones.
[Esquema]
Esquema: las páginas usan una capa propia, y esa capa usa MapTiler
Lo que ve la gente
Mapa de viviendas
Mapa de oficinas
La capa que hice
Mapas, popups y marcadores
Servicio de direcciones
El proveedor
MapTiler
Qué decidí y por qué
Interfaces y clases propias. Adapté el SDK para poder añadir mapas, popups, marcadores o una agrupación de marcadores sin complicaciones.
Un solo servicio de direcciones. Convertir coordenadas en una dirección (geocodificación) estaba repetido en varias partes de la web. Lo reuní para cambiarlo en un único sitio.
Cada mapa se carga cuando toca. Con carga diferida (lazy loading), un mapa que nadie llega a ver no hace trabajar al navegador.
Lo más difícil. A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass. Todo eso era nuevo para nosotros.
Cómo acabó. La migración salió a tiempo.
Tecnologías: MapTiler, Mapbox, Laravel, TypeScript y Sass.
Página 2. Ver una casa antes de visitarla
Galería multimedia para un portal inmobiliario
Cada vivienda puede tener fotos, vídeos y recorridos en 360 grados. Había que juntarlo todo para que quien la visita sepa rápido cómo es la casa antes de ir.
Pruébala
No es la galería del cliente. Es un álbum de viaje que he hecho para enseñarte la idea: el carrusel, las miniaturas y la rejilla señalan siempre lo mismo.
Vista
Carrusel
Rejilla
Abrir {name} en el carrusel
Estás en la {pos} de {total}. Todo lee ese mismo número, así que nada se descoloca.
Lo que hice
La cuadrícula de entrada. Las imágenes que aparecen al abrir la vivienda. Son la primera impresión de la casa.
Dos carruseles que van a la vez. Un carrusel sincronizado, con uno grande y otro de miniaturas. En el grande caben fotos, vídeos de YouTube y Vimeo, recorridos en 360 grados y el vídeo del avatar de IA.
La vista en rejilla. Para ver todas las imágenes de un vistazo y elegir.
El avatar de IA. Algunas viviendas tienen uno que las explica. Hice la ventana que lo muestra mientras sigues mirando la casa.
Compartir y preguntar. Una ventana para enviar los datos por correo o por WhatsApp, y el formulario de la propiedad.
En equipo. Renovamos la ficha entera entre todos. Yo me encargué de la parte donde se ve la casa.
Antes de publicar. También revisé y mejoré el código de mis compañeros para el despliegue.
Tecnologías: Laravel, Blade y Vue.
Página 3. Bloques de la marca entre los productos
Tienda online con Angular y SAP Spartacus
Una gran marca de moda y perfumería quería meter su propio contenido dentro del listado de productos, y tenía que encajar con cualquier búsqueda y cualquier filtro.
Pruébalo
No es la tienda del cliente: la he rehecho en pequeño, con productos inventados. Cambia lo que quieras y fíjate en que el bloque de la marca no se mueve de su sitio.
Filtro
Imagen
Vídeo
Idioma
Reproducir
Pausar
Avance del vídeo
El bloque sigue en segundo lugar. Ahora hay {count} productos.
[Los nombres en portugués de Brasil que muestra la demostración; los de español e inglés son los de cada registro]
Português
Tudo
Perfumes
Moda
Perfume floral
Bolsa pequena
Perfume cítrico
Vestido longo
Colônia fresca
Cinto
Conteúdo da marca
Reproduzir
Pausar
Progresso do vídeo
Lo que hice
El listado de productos (PLP). Lo resolví para que los bloques de la marca encajaran entre los resultados, con cualquier búsqueda y cualquier filtro.
Imagen o vídeo en el mismo sitio. Creé componentes que podían mostrar una imagen o un vídeo, con su propio reproductor de vídeo.
La ficha de producto (PDP). También trabajé en la página de cada producto y en las traducciones.
Pagar desde Brasil. Trabajé en la incorporación de un método de pago para ese país.
En equipo. Entre todos desarrollamos la interfaz de la tienda, la preparamos para varios idiomas (internacionalización) e incluimos los vídeos cuidando el rendimiento.
Después del lanzamiento. Seguimos con el mantenimiento y refactorizamos código, para simplificar cosas que se podían haber hecho mejor.
Tecnologías: Angular y SAP Spartacus.
Siguiente proyecto:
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
Saltar al contenido
Página no encontrada
Esta página no existe. Revisa la dirección o vuelve al inicio.
Descripción de la foto
Antonio, con barba larga, señala la taza que tiene en la mano con cara divertida.
