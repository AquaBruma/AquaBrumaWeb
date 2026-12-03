# AquaBruma

Sitio web de una sola página para **AquaBruma** — piscinas, jacuzzis, saunas/turcos y espacios de bienestar alrededor del agua (*Pool · Spa · Wellness*). Diseño cercano, moderno y minimalista, basado en el **Manual de Identidad 2026** (paleta azul marino/celeste, logo oficial, patrón gráfico de marca).

## Stack técnico

- HTML estático (`index.html`), sin build ni dependencias de Node en producción.
- [Tailwind CSS](https://tailwindcss.com) v3 **compilado a un archivo propio** (`tailwind.css`), sin depender de internet al abrir la página. La configuración está en `tailwind.config.js` y la fuente del CSS en `src/input.css`.
- Tipografía: **Figtree** alojada en el propio sitio (`fonts.css` + carpeta `fonts/`, licencia OFL) como sustituta de **Kripa**, la fuente oficial del manual (comercial, no disponible en Google Fonts). Si se consigue la licencia/archivo de Kripa, se incrusta con `@font-face` y se cambia `fontFamily.sans` en el `tailwind.config`.
- Paleta oficial (manual): `ink #0f2a3d`, `ocean #0e5586`, `sky #b2cbe9` (acento), `mist #dcebff`, `cream #f3ede9`, `sand #c9baa3`.
- Pantalla de entrada (`#preloader`): el logo se escribe, cae una gota que lo difumina y aparece el monograma "ab" (~4,5 s; se salta con un toque/clic o Enter). El video del hero y las animaciones de aparición arrancan cuando termina.
- Interactividad: íconos que se animan al pasar (gota, sol, luna, ondas, loto, corazón…), los cinco elementos cambian su descripción, etiquetas que se abren, franja que se pausa y una onda de agua al hacer clic/tocar.
- Ventana de detalle (`#modal`): al tocar un proyecto o una colección se abre un resumen (foto, ubicación, tipo, superficie, descripción, características y botón de WhatsApp con mensaje prellenado). Navega con flechas del teclado, botones o deslizando en el celular. Los textos viven en el objeto `DATA` del script al final de `index.html`.
- Catálogo: la opción "Catálogo" del menú lleva a "Seis formas de vivir el agua" (`#colecciones`), cuyas tarjetas abren su resumen en la ventana de detalle.
- Catálogo de productos: dentro del resumen de cada "forma de vivir el agua" las fotos de la categoría van pasando solas, y el botón "Ver productos" abre un catálogo con filtros por familia, tarjetas, ficha de cada producto (fotos, ficha técnica, características, cotizar por WhatsApp) y un formulario que envía los datos por WhatsApp. Inspirado en la estructura categoría → colecciones → modelos → ficha de ambienteazul.com.co. Todo sale de `catalogo-data.js`.
- Modo claro / oscuro: el foquito del encabezado alterna entre el fondo oscuro (por defecto) y uno claro (crema, texto marino, acento azul profundo). Se recuerda la elección de cada persona (`localStorage`, clave `aq-theme`) y se aplica antes de pintar para evitar parpadeos. Los colores salen de variables `--c-*` (bloque "TEMAS" del `<style>`); en modo claro la letra es más gruesa y más oscura que en oscuro, los textos pequeños son un punto más grandes y las etiquetas, círculos, botones y tarjetas llevan un borde navy sutil (bloque "Modo claro" del `<style>`); las zonas sobre fotos o video (hero, tarjetas con foto, comparador Día/Noche, "Cuéntanos tu idea") se quedan oscuras en ambos modos.
- Franja de mensajes (debajo del inicio): tres tarjetas redondeadas que se desplazan en bucle ("Lo que todos ven", "Lo que nosotros sabemos hacer", "La superficie es la experiencia. La profundidad es Aquabruma."); se pausa al pasar el cursor. Son 8 copias del grupo para que el bucle no deje huecos en pantallas muy anchas.
- Transición hero → franja: el hero se funde con el color de fondo de la página (`.hero-fade`, funciona en ambos temas).
- Spas Jacuzzi en 3D, dentro del catálogo "Jacuzzis & Spas" (se abre desde "Seis formas de vivir el agua" → Jacuzzis & Spas → Ver productos, o desde el menú "Spas Jacuzzi"): 20 modelos (colecciones J5, J-4, J-300 y J-200, versión más reciente de cada uno; J-400 y Play se retiraron porque no se manejan) (la categoría Spas portables y construidos ya solo tiene los Jacuzzi: se quitaron los ejemplos de empotrados y tinas): primero se ve una cuadrícula de tarjetas de colección (foto grande, título subrayado, modelos, cantidad, años y 3D/AR, al estilo de ambienteazul.com.co) y al tocar una se ven sus modelos, con chips para cambiar de colección y el enlace "Todas las colecciones", junto a los jacuzzis empotrados y tinas de ejemplo. El detalle de cada modelo muestra la experiencia 3D / realidad aumentada oficial de Jacuzzi (Brand3D, `jg-embed.brand3d.com`, en español), que **solo se carga al abrir el detalle** (al entrar al catálogo de Jacuzzi se hacen conexiones anticipadas y una precarga invisible de ~9 s con lo que comparten todos los visores; la foto del modelo es la vista por defecto: el visor carga detrás y a los 8 s aparece el botón "Ver en 3D"; desde el visor se puede volver a la foto) (es el único contenido externo del sitio). Los datos están en `spas-data.js` (id de la experiencia + miniatura en `img/spas/`; `catalogo-data.js` los convierte en productos); fuente: https://brand3d-ar.web.app/jacuzzi-hot-tubs.
- Comparador de spas Jacuzzi: en cada tarjeta (y en el detalle) el botón "+ Comparar" permite elegir hasta dos modelos (con dos elegidos, los demás botones se bloquean y avisa "Solo puedes comparar dos spas"; hay que quitar uno para elegir otro); una barra inferior muestra la selección y abre la vista "Comparar dos spas" (fotos a la par, botón al visor 3D de cada uno y tabla de características). En la comparación, "Personalizar en 3D" (por spa) o "Ver los dos en 3D y personalizar" cargan el visor oficial dentro de cada columna, cada uno con sus propias opciones de gabinete y carcasa (el visor de Jacuzzi no permite sincronizar ni leer los acabados desde fuera). La tabla hoy muestra colección y año; para agregar capacidad, medidas, volumen de agua y chorros basta con añadir `specs: { capacidad: '…', medidas: '…', volumen: '…', chorros: '…' }` a cada modelo en `spas-data.js` (se pueden sumar filas nuevas en `AQ_SPA_SPEC_LABELS`); las filas aparecen solas y se resaltan las diferencias.
- Foquito (tema claro/oscuro) disponible en todas partes: encabezado, botón flotante abajo a la izquierda (solo aparece mientras el encabezado está oculto, para no tener dos foquitos a la vista), barra del catálogo y ventanas de detalle. Todos los botones con `data-theme-switch` se sincronizan.
- Pie de página: razón social AQUABRUMA SAS, NIT 902062194-8, dirección (Cra 42, Auto. Sur # 75-83, Local 271, Nivel 2, Itagüí, Medellín), gerencia@aquabrumapools.com y un mapa de Google Maps teñido con los colores del sitio (filtros CSS; en tema oscuro con un pin propio). El mapa es contenido de terceros: solo se carga con el permiso de cookies (o con el botón "Permitir y ver el mapa"); sin permiso se ve una tarjeta con enlace a Google Maps. La ubicación sale de la dirección escrita (`data-map` en `#footer-map`): conviene verificar que el pin cae en el local correcto y, si no, reemplazar la consulta por las coordenadas exactas.
- Asesores de WhatsApp (`advisors.js`): todos los botones de WhatsApp (flotante, encabezado, menú, catálogo, fichas de producto, comparador, formularios, ventanas de proyectos y categorías) abren las dos tarjetas de los asesores flotando sobre el botón (sin recuadro ni ventana; el mensaje con el producto viaja dentro del enlace) con Juan Castañeda (+57 319 482 2386) y Mónica Henao (+57 312 331 1627), asesores de experiencias, con avatares dibujados. El mensaje incluye lo que la persona estaba viendo (producto, colección, comparación o proyecto) y se saluda al asesor elegido ("Hola Juan, me interesa «Jacuzzi® J509»…"); en inglés sale en inglés. Para cambiar un asesor, editar `AQ_ADVISORS` en `advisors.js` (se puede usar `photo: 'img/…'` en lugar del dibujo). El pie de página muestra los dos números con enlace directo (`data-wa-direct`). El número de ejemplo anterior (+57 300 000 0000) ya no se usa.
- Banner de video en las colecciones Jacuzzi: reproductor oficial de YouTube (youtube-nocookie.com) del video "Introducing the Jacuzzi J5™ Collection" del canal Jacuzzi® Official (id `HJV5D7RL4FI`, atributo `data-yt` en `.spa-banner`), silenciado, en bucle y sin controles,. Es contenido de terceros: solo se carga con el permiso de cookies (sin permiso aparece el botón "Permitir y ver el video"). No se descarga ni se aloja el video. Para cambiarlo, reemplazar el id.
- Ficha de colección Jacuzzi (banner + carrusel de características): al entrar a una colección que tenga datos en `AQ_SPA_COLLECTION_INFO` (`spas-data.js`) se muestra un banner con su nombre y frase, un carrusel de características (flechas y deslizable en el celular) y debajo los modelos. Hoy están la J5, la J-4, la J-300 y la J-200 (8, 8, 8 y 5 características; fotos en `img/j5/`, `img/j4/`, `img/j3/` e `img/j2/` entregadas por el cliente; textos propios en español, traducidos al inglés). Una colección puede llevar además `video: '<id de YouTube>'` (reproductor oficial, silenciado y en bucle, solo con permiso de cookies; hoy la J-4). Para agregar otra colección: sumar su clave (`'J-4'`, etc.) con `banner`, `title`, `tagline` y `features`. Las fotos y marcas son de Jacuzzi®; confirmar con Jacuzzi su autorización de uso.
- **Configurador de piscinas en 3D** (`#configurador`, menú "Diseña tu piscina"): simulador propio y original de AquaBruma, hecho con three.js (MIT), sin imágenes de terceros: todo se genera por código (texturas procedurales de mosaico, porcelanato, piedra, madera; agua con reflejo real del entorno (espejo plano), oleaje y cáusticas; cielo con nubes, día y noche; terraza, casa moderna de dos plantas, palmeras, tumbonas y vegetación de ejemplo; render nítido con sombras de alta resolución). Se abre en pantalla completa y se descarga solo al usarlo (`configurador.js` ≈ 650 KB + `configurador.css`). Pasos: Estilo (5 diseños de partida, uno de ellos "Espejo") → Forma y medidas (rectangular, esquinas suaves, en L, orgánica; largo, ancho y profundidad) → Revestimiento (membrana lisa/con diseño o franjas, mosaico vítreo, porcelanato, piedra; se puede combinar: "Aplicar a" todo, piso, paredes o escalera) → Borde y terraza (incluye el interruptor **Borde espejo**: agua a ras de la terraza, estilo piscina infinita) → Agua y luz (4 colores de agua, luces cálida/azul/cambiante, día/noche) → Extras (escalera con ancho, número de peldaños, extremo, posición y material propios; spa adosado; tumbonas) → Resumen (área y volumen aproximados). **pantalla completa** real del navegador. Botón **«Quitar el agua»** (barra de abajo y paso «Agua y luz», interruptor «Ver sin agua») para ver el fondo, los muros y la escalera sin agua. Vistas: aérea, frontal, planta, a ras del agua, desde la terraza; girar solo; descargar imagen con marca; copiar enlace del diseño (`?diseno=…`, que se abre solo al entrar); y **"Pedir cotización"**, que envía el diseño completo (medidas, materiales, enlace) a los asesores por WhatsApp. Funciona en español e inglés y en celular. Los colores y acabados son **de ejemplo**; cuando los proveedores entreguen sus texturas, se reemplazan en `src/configurador/catalog.js` y `textures.js`.
  - Código fuente en `src/configurador/` (`catalog.js` opciones, `textures.js` texturas, `geometry.js` formas, `scene.js` escena 3D, `ui.js` panel, `main.js`). Para recompilar: `npm install` y `npm run build:cfg` (genera `configurador.js`; `node_modules` no se publica).
  - No usa servicios externos ni cookies; si el navegador no soporta WebGL muestra un aviso y el botón de asesor.
- **Configurador de saunas en 3D** (`#sauna`, menú "Diseña tu sauna"): segundo simulador propio, con el mismo motor (three.js) y el mismo panel, pero en un archivo aparte (`sauna.js` ≈ 610 KB, se descarga solo al usarlo; reutiliza `configurador.css`). Pasos: Estilo (4 diseños: Compacta, Familiar, Premium, Infrarrojos) → Espacio (ancho, fondo y alto; piso: baldosas del espacio / baldosas y tarimas / caucho y tarimas) → Distribución (bancas al fondo, en L, en U o laterales; 1 o 2 niveles; puerta sola, con panel de vidrio o frente de vidrio completo; posición de la puerta) → Materiales (7 maderas, aplicables por separado a paredes, techo, bancas y exterior) → Calor y luz (estufa mural, de pie o de leña con chimenea, paneles infrarrojos; focos y tira LED en 4 colores) → Opciones (cubo y cucharón, termo-higrómetro, respaldos; montaje, instalación eléctrica, tratamiento de la madera) → Resumen (medidas exteriores e interiores, capacidad en personas y potencia de estufa sugerida, ambas aproximadas). Vistas: corte interior, dentro de la sauna, exterior y planta; luz de la habitación día/noche; pantalla completa, descarga de imagen, enlace del diseño (`?sauna=…`) y "Pedir cotización" por WhatsApp. Código en `src/sauna/` (`catalog.js`, `layout.js` cálculo de bancas/puerta/estufa, `scene.js`, `ui.js`, `main.js`); se recompila con `npm run build:sauna`. Las maderas, estufas y accesorios son **de ejemplo**: cuando los proveedores entreguen sus productos se reemplazan en `src/sauna/catalog.js`. Diseño propio: no usa código, textos ni imágenes de otros configuradores.
- Idiomas (español / inglés): botón "EN / ES" en el encabezado. El sitio está escrito en español y `i18n.js` traduce en vivo todo el texto (y alt, aria-label, title, placeholder, título y descripción) con el diccionario `i18n-en.js` (clave = texto en español; reglas para nombres y mensajes de WhatsApp al final del archivo). También traduce lo que el sitio crea después (catálogo, ventanas, comparador, cookies) porque vigila los cambios de la página. Idioma inicial: `?lang=en|es` en la dirección → lo guardado (`aq-lang`) → idioma del navegador (inglés si empieza por "en"). Los mensajes de WhatsApp y el visor 3D (`?lang=`) salen en el idioma activo. Para traducir un texto nuevo: sumar una línea en `i18n-en.js`; en inglés, `AQ_I18N.missing()` en la consola lista lo que falta.
- Cookies y privacidad (`cookies.js`): aviso inferior después de la entrada (Aceptar todas / Solo necesarias / Configurar), ventana de preferencias con la política de cookies y privacidad, y enlaces "Política de privacidad" / "Configurar cookies" en el pie de página. La elección se guarda en `aq-consent`. El visor 3D de Jacuzzi® (el único contenido de terceros) **no se carga hasta que la persona lo permite** (en cada ficha y en el comparador aparece "Permitir y ver en 3D"); la precarga también espera el permiso. `AQConsent.third()` / `AQConsent.grantThird()` / evento `aq:consent` permiten usarlo desde otros scripts.
- Marcas (`#marcas`, antes de "Seis formas de vivir el agua"): cuadrícula de 11 logos PNG sin recuadro y sin enlaces (75 % del tamaño original; el de Renolit, que es cuadrado, va un poco más grande). En tema oscuro se ven en blanco y se aclaran al pasar el cursor; en tema claro, en gris y a color al pasar el cursor (en celular a color). Para agregar o quitar una marca, editar la lista `<ul>` de esa sección.
- JavaScript vanilla (sin frameworks): menú móvil, dropdown de navegación, header que se oculta/muestra al hacer scroll, animaciones de aparición (`IntersectionObserver`), carrusel deslizable de colecciones.

## Estructura del proyecto

```
index.html              → toda la página (una sola sección por bloque, comentada)
aquabruma-logo.png      → logotipo oficial (celeste de marca, fondo transparente)
ab-mark.png             → monograma "ab" oficial (se usa en favicon e íconos)
aquabruma-logo-dark.png → logo en marino (para el modo claro)
pattern-olas-claro.png  → patrón en celestes de marca (para el modo claro)
pattern-olas.png        → patrón gráfico oficial (insumos gráficos del manual)
espacio-dia.jpg,
espacio-noche.jpg       → par de imágenes del comparador Día / Noche (piscina; la de noche es una versión simulada)
jacuzzi-dia.jpg,
jacuzzi-noche.jpg       → segundo par del comparador (jacuzzi; la de noche es una versión simulada)
catalogo-data.js        → productos del catálogo ("Ver productos"): categorías, familias, fichas técnicas y fotos. DATOS DE EJEMPLO
img/spas/               → miniaturas (webp con fondo transparente) de los 20 spas Jacuzzi; `spas-data.js` → lista de modelos
img/marcas/             → logos (PNG) de las 11 marcas aliadas (Gres Aragón, Renolit, Jacuzzi, Togama, Reviglass, Mapei, AstralPool, Jandy, Pentair, Hayward, Emaux), tomados de sus sitios oficiales
img/                    → fotos del sitio (copias locales de las de stock)
favicon.*, icon-*.png,
apple-touch-icon.png,
site.webmanifest        → íconos y metadatos del sitio
robots.txt, sitemap.xml → SEO básico
hero-poster-1/2.jpg     → fotogramas de respaldo (poster) para los videos del hero
hero-dia.mp4,
hero-dia-poster.jpg   → video y portada del hero en modo claro (Pexels 8045121, licencia gratuita: piscina de borde infinito frente al mar con una palmera; recortado del segundo 8 al 10, 2 s, ~1 MB). Solo se descarga si la persona activa el modo claro
hero-atardecer.mp4,
hero-atardecer-poster.jpg → video y portada del hero en modo OSCURO (Pexels 39576530, licencia gratuita: casa con piscina y cascada frente a una bahía, al atardecer; 1920×1080, 5,9 s, 4,3 MB)
352854_medium.mp4,
352876_medium.mp4       → videos nocturnos anteriores del hero (ya no se usan; se pueden borrar)
```

## Cómo regenerar tailwind.css

`tailwind.css` es el diseño ya compilado. Si se agregan o cambian clases de Tailwind en `index.html` (o en `catalogo-data.js`), hay que regenerarlo con Node instalado:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i src/input.css -o tailwind.css --minify
```

Los estilos propios (animaciones, temas claro/oscuro, etc.) siguen dentro del `<style>` de `index.html` y no necesitan este paso.

## Ver el sitio en local

No requiere instalación. Basta con levantar cualquier servidor estático desde esta carpeta, por ejemplo:

```bash
python -m http.server 4173
```

y abrir `http://localhost:4173/index.html`. (Abrirlo directamente como archivo `file://` también funciona, salvo por el video de fondo, que algunos navegadores restringen sin servidor).

## Pendientes / por confirmar

- **Datos de contacto**: el número de WhatsApp (+57 300 000 0000), correo y dirección son de ejemplo — reemplazar por los datos reales de AquaBruma.
- **Dominio**: `robots.txt`, `sitemap.xml` y las etiquetas Open Graph usan `https://aquabrumapools.com` como marcador de posición.
- **Contenido de testimonios y proyectos**: son de ejemplo, pendientes de contenido real del negocio.
- **Tono de los textos**: están redactados en "tú" (cercano). Si el gerente prefiere "usted", es un ajuste rápido de textos.
- **Fotografía**: el manual pide detalles, texturas y tonos verde-azulados suaves (nada de piscinas azul saturado, flotadores ni imágenes de IA). Las fotos de stock actuales siguen esa línea, pero deben cambiarse por fotos propias de AquaBruma.

- **Comparador Día / Noche** (pestañas Piscina y Jacuzzi): las imágenes de noche (`espacio-noche.jpg`, `jacuzzi-noche.jpg`) son versiones *simuladas* (procesadas por computador) de las de día. Reemplazar cada par por fotos reales del mismo proyecto de AquaBruma, de día y de noche, con el mismo encuadre.

- **Datos de los proyectos**: ubicaciones, superficies, años y descripciones de la ventana de detalle son de ejemplo. Reemplazar por los datos reales de cada proyecto en el objeto `DATA` (al final de `index.html`).

- **Productos del catálogo**: los 26 productos de `catalogo-data.js` (nombres, medidas, capacidades, descripciones) son de ejemplo. Reemplazar por los productos reales y sus fotos.

- **Fotos de stock**: todas las fotos (32) viven en `img/` (descargadas de Unsplash, licencia gratuita; 1200 px, ~6 MB en total), así que la página no depende de ningún servidor externo. Son de ejemplo: cambiarlas por fotos propias de AquaBruma, manteniendo el mismo nombre o actualizando las rutas en `index.html` y `catalogo-data.js`.

- **Política de cookies y privacidad**: el texto de `cookies.js` es un borrador técnico, no asesoría legal. Pedir a un asesor legal que lo revise (tratamiento de datos, responsable, contacto, términos y condiciones, que hoy sigue como enlace vacío).
- **Traducción al inglés**: la hizo una IA; conviene que una persona de habla inglesa revise el tono de los textos largos y de las fichas.
- **Spas Jacuzzi 3D**: confirmar con Jacuzzi/Brand3D que AquaBruma puede mostrar sus modelos (miniaturas y visor) como distribuidor; el visor muestra al final de cada experiencia las opciones de acabado de Jacuzzi. Pendiente: agregar precios/medidas reales y revisar qué modelos se venderán en Colombia (se muestran los 29 de la lista pública).
- **Uso de logos de marcas**: los logos pertenecen a sus titulares. Confirmar que AquaBruma tiene autorización para mostrarlos como marcas aliadas/distribuidas, y reemplazar por las versiones oficiales de sus kits de marca si las tienen (algunos logos son de baja resolución: Jandy, Emaux, Reviglass).

## Despliegue

Al ser un sitio 100% estático, se puede desplegar directamente en Netlify, Vercel, GitHub Pages o cualquier hosting estático, sin pasos de build.

## Publicación en Hostinger (por Git)
- Dominio: `https://aquabrumapools.com` (sin www; el `.htaccess` redirige `www` y `http` a esa dirección). Plan: hosting web (Premium) con la función **Git** de hPanel.
- En hPanel: Sitios web → (sitio) → **Avanzado → Git** → conectar GitHub (autorizar la extensión de Hostinger en el repositorio `AquaBruma/AquaBrumaWeb`), rama `main`, directorio `public_html`, activar **Auto-deployment**. Cada `git push` a `main` actualiza el sitio.
- `.htaccess`: fuerza HTTPS y dominio sin www, oculta archivos de desarrollo (`.git`, `src`, `README.md`, `tailwind.config.js`), comprime y define la caché (imágenes y videos 30 días, código 1 día, HTML 5 minutos).
- Activar el **SSL gratuito** en hPanel (Seguridad → SSL) antes de forzar HTTPS.
- Los archivos `banner-colecciones*.mp4` están en `.gitignore` y no se publican.
- Después de publicar: probar inicio, videos, catálogo, visor 3D, mapa y cookies en una ventana privada; si algo no se actualiza, vaciar la caché del sitio en hPanel y recargar con Ctrl+F5.

**Caché del navegador:** Hostinger guarda los archivos .js/.css hasta 7 días. Por eso `index.html` los llama con `?v=AAAAMMDDx` (por ejemplo `configurador.js?v=20261020c`). Cada vez que se cambie un .js o .css, hay que cambiar ese número en `index.html` (buscar `?v=`) para que los visitantes reciban la versión nueva.

**Texturas reales de proveedores (configurador de piscinas):** el mosaico vítreo usa las fotos de **Reviglass** (61 referencias: series KA, LM, PA, PS, DK, Mix Iris, Niebla…), en paños de 33,5 × 33,5 cm. Las fotos originales (pesadas) están en `texturas-nuevas/` y **no se publican** (están en `.gitignore`). Para el sitio se generan versiones optimizadas en `img/texturas/reviglass/` (`<id>.jpg` 1024 px recortada en cuadrícula exacta para que se repita sin costuras, y `<id>-t.jpg` miniatura). La lista está en `src/configurador/reviglass.js` y se enlaza en `catalog.js`. En el selector hay filtro por color (Azul, Verde, Blanco, Gris, Negro, Marrón, Rosa). No se usaron los archivos `MDC_*` (plantillas en gris) ni las de concreto. Para agregar otra familia de mosaico: poner las fotos en `texturas-nuevas/`, generar las versiones optimizadas y añadirlas a `reviglass.js` (o a un archivo nuevo).

**Membranas Renolit Alkorplan (configurador de piscinas):** 25 referencias en `img/texturas/renolit/` y lista en `src/configurador/renolit.js`. «Membrana lisa»: Serie 2000 (7 colores) y Extreme (7); se usa el color de la foto y la foto es la miniatura. «Membrana con diseño»: Ceramics (4, mosaico impreso, se asume tesela de 2,5 cm) y Touch (7, texturizadas; la foto se repite en espejo cada 0,9 m, o 0,5 m si es detalle), más 2 diseños de ejemplo (franjas). Datos de producto mostrados: rollos de 1,60 a 2,10 m de ancho y 20 a 25 m de largo; espesor 1,5 mm (uso general, serie 2000) y 1,8 a 2,0 mm (premium/texturizadas/comerciales: Extreme, Ceramics y Touch; **pendiente de confirmar por línea con Renolit**). Las medidas de escala de Touch y Ceramics son estimadas y se ajustan en `renolit.js` (`size`, en metros por repetición).

## Páginas internas (para Google)

Además de la página principal, el sitio tiene páginas reales, cada una con su dirección, título y descripción (así Google puede mostrar enlaces rápidos): `/spas/`, `/piscinas/`, `/saunas/`, `/nosotros/`, `/contacto/`, `/disena-tu-piscina/` y `/disena-tu-sauna/`. Las dos últimas abren el configurador 3D en la misma página.

- **Cómo se generan:** `python tools/build_pages.py` (toma el encabezado, el foquito y el botón de WhatsApp de `index.html`, escribe `<carpeta>/index.html`, `i18n-pages-en.js` con la traducción al inglés y `sitemap.xml`). Para cambiar un texto o agregar una página se edita `PAGES` en ese script y se vuelve a correr. Después hay que recompilar los estilos: `npx tailwindcss@3.4.17 -c tailwind.config.js -i src/input.css -o tailwind.css --minify` (Tailwind ya lee `./*/index.html`).
- **Archivos compartidos:** `site.css` (estilos que antes estaban dentro de `index.html`), `page.js` (menú, tema claro/oscuro, encabezado y carga de los configuradores en las páginas internas).
- `/?catalogo=spas` abre el catálogo de spas en la página principal.
- La carpeta `tools/` no se publica (no va en el zip).
- Para que Google las encuentre: en Google Search Console agregar `aquabrumapools.com` y enviar `https://aquabrumapools.com/sitemap.xml`. Los enlaces rápidos los decide Google y pueden tardar semanas.

**Enlaces compartibles en la página principal:** cada sección tiene su propia dirección (`aquabrumapools.com/#nosotros`, `#proyectos`, `#colecciones`, `#configurador`, `#sauna`, `#contacto`…). La dirección del navegador se actualiza sola mientras se baja, y al abrir un enlace con `#sección` se baja hasta ahí cuando termina la pantalla de entrada. El catálogo también: `?catalogo=spas&coleccion=Colección J5&producto=jz-j509` abre el spa exacto (y al volver o cerrar la dirección se limpia). Los diseños de los configuradores se comparten con `?diseno=` y `?sauna=`.

## Spas PW (Premier Wellness)

Categoría **Spas PW** en el catálogo (menú desplegable y menú del celular: «Spas PW», con la gota) y página propia `/spas-pw/`. 16 referencias (BD-001 JAZ … BD-018 RIO 160), 9 colores cada una (Copper, Gypsum, Midnight, Ocean Wave, Oyster, Pearl, Sunset, White, White Marble; gabinete negro).
- **Tarjetas:** 2 o 3 fotos de portada que cambian solas al pasar el mouse (en celular, mientras la tarjeta está a la vista) y los puntos de color disponibles.
- **Detalle:** selector de color; al elegirlo aparecen las fotos de ese color (producto con fondo transparente primero, luego los detalles) con miniaturas. Botón de cotizar por WhatsApp que incluye el color elegido. La dirección guarda el modelo y el color: `?catalogo=spaspw&producto=pw-bd-007&color=copper`.
- **Datos:** capacidad, medidas, volumen y chorros salen de las fichas técnicas (PDF) de cada carpeta; las referencias sin ficha (LIO, ZEN, RIO 200, RIO 220, JORDAN, CONGO, RIO 180) muestran solo nombre y colores hasta que se tengan. Para corregir un dato: `OVERRIDES` en `tools/build_pw.py`.
- **Cómo se genera:** las fotos originales están en `texturas-nuevas/Spas PW/` (no se publican). `python tools/build_pw.py` crea las versiones livianas en `img/spaspw/` (fondo blanco → transparente en las fotos de producto, WebP) y `spaspw-data.js`; después `python tools/build_pages.py` (actualiza `/spas-pw/` y el sitemap). Textos en inglés: `i18n-pw-en.js`.
- El código del catálogo está en `index.html` (`cardPW`, `detailPW`) y los datos de la categoría en `catalogo-data.js` (`spaspw`).

**Recorte de las fotos de los spas PW:** `cutout()` en `tools/build_pw.py` quita el fondo blanco con umbral estricto (no se come el acrílico blanco), borra la sombra gris que algunas fotos traen bajo el gabinete (RIO 160/180/200/220), suaviza el contorno y des-mezcla el blanco del borde (sin halo). Para rehacer solo los recortes: `RECUT=1 python tools/build_pw.py` (opcional `ONLY=BD-017`).

**Atrás / adelante del navegador:** en el catálogo, abrir una categoría, una colección o un spa agrega una entrada al historial; las flechas del navegador restauran ese paso o cierran el catálogo, y el botón «Volver» de la página sigue disponible. Cambiar de color o de filtros no agrega entradas.

## Simulador de piscinas: escenarios y realismo (2026-11-28)

- **Tres escenarios** (selector «Escenario», arriba a la izquierda): **Casa** (jardín con villa, césped 3D, cama balinesa, sala exterior), **Mar** (terraza con baranda de vidrio sobre acantilado, mar animado, islote, pinos y pérgola) y **Jardín** (setos, cipreses, muro, pérgola con luces y fogata). Se guarda en el enlace compartido (`env`).
- **Día, atardecer y noche** (botón del sol en la barra): cielos fotográficos de día y atardecer; de noche, faroles, luces de camino, fogata, ventanas encendidas y estrellas.
- **Efectos:** brillo de las luces y sombra de contacto (solo computador; la sombra de contacto arranca apagada en gráficas integradas Intel y los efectos se reducen solos si el equipo va lento). En celular se dibuja sin efectos y con menos césped.
- **Código:** `src/configurador/environment.js` (escenarios y muebles), `foliage.js` (árboles, setos, palmas, césped), `sky.js` (cielo y mar), `scene.js` (piscina, agua, luces, cámara). Recompilar: `npm run build:cfg`.
- **Materiales:** de [Poly Haven](https://polyhaven.com) con licencia CC0 (uso comercial libre, sin atribución): cielos `kloofendal_48d_partly_cloudy_puresky` y `belfast_sunset_puresky`; texturas `brown_planks_03`, `leafy_grass`, `stone_tiles_02`; modelos `sofa_02`, `outdoor_table_chair_set_01`, `Lantern_01`, `potted_plant_04`, `stone_fire_pit`, `rock_moss_set_01`. Los originales están en `texturas-nuevas/polyhaven/` (no se publican); `python tools/build_env.py` genera las versiones livianas en `img/env/` (≈ 5,5 MB, se descargan solo al abrir el simulador). Vegetación, casa y muebles restantes se generan por código.
- El zip para Hostinger se crea con `python tools/make_zip.py`.


### Escenario Montaña, borde desbordante y escaleras (2026-11-28)

- **Montaña** (cuarto escenario): cordillera, laderas con cafetales y bosque, casa campestre moderna (concreto, madera, caña y piedra), baranda, tumbonas y muros de contención. Todo se genera por código; se inspira en las fotos de un proyecto que envió el cliente, que no se publican.
- **Estilo «Desbordante»** y opción *Borde desbordante* (paso «Borde y terraza»): el agua cae por el lado del paisaje y el extremo derecho hacia un canal de recolección, con muro enchapado. Solo formas rectangular y en L, sin spa y en el escenario Montaña (al activarlo se cambia solo).
- **Extras de agua:** playa húmeda (rectangular y en L), cuello de cisne y cascada de lámina (todas menos orgánica). Se guardan en el enlace compartido y salen en el resumen y en el mensaje de cotización.
- **Escaleras:** los peldaños antes se tapaban entre sí y se veía un solo bloque. Ahora cada uno tiene su franja, un filo de contraste, y siempre salen los peldaños pedidos (la contrahuella se ajusta a la profundidad).
- **Código:** `src/configurador/mountain.js` (paisaje y casa) y `features.js` (desbordante y chorros).

### Rendimiento del simulador (2026-11-28)

- **Modo liviano** (celulares y gráficas integradas Intel/AMD; los equipos potentes pasan solos si van lentos): con la cámara quieta la escena fija se dibuja una vez y en cada cuadro solo se actualizan agua, chorros y fuego (`src/configurador/cached.js`); al girar o mover controles se dibuja con menos resolución; el reflejo se rehace solo cuando cambia la vista; menos árboles y césped; sin efectos de brillo.
- Para todos: sombras recalculadas solo cuando algo cambia, cielo pintado al final, escenario armado una vez al terminar de cargar (antes se rearmaba con cada archivo).
- No ocultar ni mostrar luces en tiempo real: obliga a recompilar los materiales (congelón de ~4 s en Intel UHD).
- Medido en un Intel UHD (escenario Montaña): de 200–400 ms por cuadro a ~6 ms quieto y ~60 ms girando.

### Borde desbordante en todos los escenarios y agua con movimiento (2026-11-28)

- El borde desbordante funciona en Casa, Mar, Jardín y Montaña (formas rectangular y en L, sin spa). En Casa y Jardín se forma un jardín hundido junto al muro; en Mar la terraza termina en el filo, sobre el acantilado.
- Corregido: la superficie del agua nunca se movía (el `Reflector` copia los uniformes y quedaba con un reloj propio detenido).
- Agua: olas más marcadas, corriente hacia los bordes, destellos, chispas de sol y ondas donde caen los chorros. Caída: lámina curva con vetas que aceleran, filo brillante, espuma y salpicaduras en el canal.

### Nombre «Sin Fin» y enchape exterior (2026-11-28)

- El borde desbordante ahora se llama **Sin Fin** en el simulador y en los textos del sitio (las descripciones para Google conservan «desbordantes» entre paréntesis). El identificador interno sigue siendo `desbordante`/`infinity` para no romper enlaces compartidos.
- El estilo «Sin Fin» ya no cambia de escenario.
- El muro exterior usa el mismo enchape que las paredes de la piscina (`claddingMaterial`).
- Corregido: en modo liviano, las fotos de mosaico y membrana no aparecían hasta mover la vista.

### Elementos que se arrastran y opciones del spa (2026-11-28)

- En la vista 3D se arrastran la escalera, la playa húmeda, el cuello de cisne, la cascada, el spa y las tumbonas. Arrastrar sobre un espacio libre sigue girando la cámara. Las posiciones van en el enlace compartido (`pos`) y hay un botón para volver a las originales (paso «Extras»).
- Reglas: escalera y playa se pegan a cualquiera de los lados (rectangular y en L); chorros sobre el borde (en Sin Fin no se permiten los lados por donde cae el agua); spa y tumbonas sobre la terraza (las tumbonas miran al agua y esquivan el spa).
- Spa: redondo o cuadrado, elevado o **empotrado** (a ras de la terraza; al acercarlo se pega a la piscina). La playa tiene control de largo.
- Código: `src/configurador/movers.js` (dónde puede ir cada cosa), `drag.js` (puntero), `make_*` en `scene.js`.

### Escalera y playa húmeda (2026-11-28)

- Regla pedida por el cliente: con playa húmeda, el primer peldaño queda a la misma altura que la playa y el último no pasa del ancho de la playa. Por defecto la escalera va al lado de la playa (extremo elegible) y la playa se acorta para no montarse. Sin playa, la escalera es como antes.

### Luces de la piscina (2026-11-28)

- Rehechas como lámparas empotradas (aro, lente y resplandor) con foco hacia adentro: 3 en modo liviano, 4 en equipos potentes, repartidas solo en tramos de pared libres de escalera y playa (`lampSpots` en `movers.js`), y se apartan al arrastrarlas. Apagadas de día, suaves al atardecer, plenas de noche; el agua es más transparente de noche.
- Antes quedaban enterradas dentro de la playa o la escalera y hacían manchas blancas en la pared.

### Escaleras de un solo color y luces editables (2026-11-28)

- Escalera y playa ya no tienen franjas de contraste en los filos: quedan del color del revestimiento elegido.
- Paso «Agua y luz»: agregar y quitar puntos de luz (1 a 8), arrastrarlos por las paredes en el 3D, cambiar la altura de cada uno o igualarlas, y volver a la distribución automática. Se guardan en el enlace (`lamps`).
- La luz de las lámparas se calcula en el material de la piscina (`lampLight` en `scene.js`), no con luces de three.js: agregarlas no recompila materiales ni hace más lento el simulador.

### Rejilla perimetral, spa integrado y escaleras en cualquier forma (2026-11-28)

- **Desbordante con rejilla** (paso «Borde y terraza»): piedra mojada, lámina de agua que sobresale en una sola línea, rejilla perimetral con inglete y remate; sirve en todas las formas y se combina con Sin Fin (rejilla en los lados sin muro). Código: `src/configurador/overflow.js`.
- **Playa y luces:** si la playa está al fondo o a la izquierda, las lámparas van en su muro exterior; las movidas a mano que queden tapadas pasan a ese muro.
- **Spa «En la piscina»:** dentro del vaso, con el enchape de la piscina, pegado a un lado o esquina (no en forma orgánica). Es compatible con Sin Fin.
- **Escaleras en esquinas suaves y orgánica:** un saliente del contorno con los peldaños; se arrastra por el borde.

### Ajustes de bordes (2026-11-28)

- La rejilla ya no lleva remate exterior de piedra: la terraza llega hasta la rejilla.
- Se quitó el **borde espejo** y el estilo «Espejo» (pedido del cliente; no reponer). El simulador abre ahora con «Moderna». Los enlaces antiguos con espejo abren sin él.
- Con Sin Fin, la rejilla va solo en los lados por donde no cae el agua.
- La ficha de proyecto «Piscina Espejo» del catálogo es contenido comercial y no se tocó.

### Unión de rejilla y Sin Fin (2026-11-28)

- Con los dos sistemas activos, cada extremo de la rejilla descarga en el canal de recolección (`buildSpills`): en el fondo la rejilla gira la esquina; en el extremo cercano el canal se prolonga. Revisado en Casa, Mar, Jardín y Montaña, y en piscina en L.

### Esquinas Sin Fin, medidas de spa, altura de playa y luces libres (2026-11-28)

- Sin Fin con rejilla: el muro, el filo y el canal se alargan el ancho de la rejilla (`wrap`) y el agua se desborda sobre él; ya no hay chorros de descarga. La terraza y los escenarios se retiran en la misma medida.
- Spa: diámetro, o largo y ancho (1,6–3,6 m). El spa dentro de la piscina tiene sus muros 1 cm bajo el agua.
- Playa: altura desde el fondo (la escalera arranca a esa misma altura).
- Luces: al arrastrarlas se sueltan sobre cualquier superficie bajo el puntero (paredes, contrahuellas, playa, spa, fondo).

### Sin superposiciones, varias playas y piscinas combinadas (2026-11-28)

- Con Sin Fin, la rejilla llega hasta la cara del muro de caída (el agua ya no la tapa en las puntas).
- Reparto sin montajes (`layout.js`), en este orden: bocas de piscinas combinadas, spa interior, escalera, playas. Lo que no cabe se corre, se acorta o pasa a otro lado. Junto a un spa o playa, la escalera arranca a su altura y no pasa de su fondo.
- Hasta 4 playas (`playas`), cada una con largo y altura; se arrastran.
- Hasta 3 **piscinas combinadas** (`annex`, paso «Forma»): se suman al contorno principal, con ancho, largo, profundidad y muro divisorio 1 cm bajo el agua; se arrastran. No disponibles con Sin Fin. Todas comparten nivel de agua y revestimiento.

### Cisne y cascada detrás de la rejilla (2026-11-28)

- El cuello de cisne y la cascada se arrastran por el borde y también hacia atrás sobre la terraza (hasta 1,8 y 1,4 m); el chorro se alarga para seguir cayendo dentro del agua. Con rejilla quedan siempre detrás de ella.

### Uniones limpias, varios spas y saunas en el proyecto (2026-11-28)

- Piscinas combinadas en rectangular y L: contorno por unión exacta (`unionRects`); los extremos se empalman con esquinas y vecinas.
- Hasta 3 spas (`spas`), cada uno con forma, instalación y medidas. Los spas ya no tienen luz propia de three.js.
- Saunas: en «Diseña tu sauna» → Resumen → «Guardar diseño» (se guarda en `localStorage` de ese navegador, clave `aq-sauna-designs`). En piscinas, paso «Extras» → Saunas, hasta 2, arrastrables; el diseño viaja dentro del enlace compartido. El modelo sale de `saunaModel()` en `src/sauna/scene.js`.

### Mover elementos entre piscinas (2026-11-28)

- Escalera, playas y spas integrados se arrastran de la piscina principal a las combinadas (rectangular y L) y toman la profundidad de la piscina donde quedan (`allSides()`; claves `a0:far`, etc.). El resto (cisne, cascada, luces, spas por fuera, saunas, tumbonas) ya podía ir a cualquier parte.
- En piscina principal curva, la escalera puede ir al borde de una piscina unida.

### Sin Fin y rejilla con piscinas combinadas (2026-11-28)

- El borde Sin Fin funciona con piscinas unidas (rectangular y L): cae por los lados del paisaje rodeando las unidas; la rejilla va por el lado seco (`splitOutline`). Con Sin Fin las uniones guardan 1,1 m de las dos esquinas donde empieza y termina la caída.
- Elegir un estilo ya no borra las piscinas ni las saunas agregadas.

## Colores de la rejilla desbordante

Con el sistema desbordante activo (paso «Borde y terraza») se elige uno de 12 acabados, enviados por el cliente: Urban Blanco, Urban Gris, Urban Beige, Urban Grafito, Petra Crema, Petra Ocre, Petra Beige, Petra Gris, Petra Antracita, Zarci, Selene Blanco y Selene Crema. El color se aplica a la rejilla y a la piedra de su borde, y sale en el resumen y en el mensaje de cotización.

- Catálogo: `GRATE_COLORS` en `src/configurador/catalog.js` (estado `grateColor`, por defecto Petra Beige).
- Texturas: `img/texturas/rejilla/<id>.jpg` (256 × 256, recortadas de la imagen de muestras; se pueden reemplazar por archivos de mayor resolución con el mismo nombre).

## Fichas técnicas (PDF)

Cada spa del catálogo (20 Jacuzzi y 16 PW) tiene el botón «Descargar ficha técnica (PDF)» en su vista de producto, y los datos de la ficha (capacidad, medidas, volumen de agua, chorros y pesos) salen del mismo PDF.

- Carpeta `fichas-tecnicas/`, con archivos «Ficha técnica <Marca> <Referencia>.pdf»:
  - `jacuzzi/`: fichas de Jacuzzi (traducción al español de la documentación del fabricante), p. ej. `Ficha técnica Jacuzzi J509.pdf`.
  - `pw/`: ficha de AquaBruma de cada spa PW (2 páginas), p. ej. `Ficha técnica PW BD-001 JAZ.pdf`. Incluye BD-004 AZU, que aún no está en el catálogo.
  - `pw/fabricante/`: fichas, manuales y guía de preinstalación de Premier Wellness. Solo archivo interno en este equipo: **no se suben a GitHub ni al sitio** (están en `.gitignore`).
- `tools/build_fichas.py importar` copia, renombra y comprime (de ~5 MB a ~0,8 MB) las fichas desde Descargas; `tools/build_fichas.py datos` lee los PDF de `fichas-tecnicas/` y escribe `fichas-data.js` (`window.AQ_FICHAS`, que `catalogo-data.js` mezcla con los datos de cada producto). Para agregar o cambiar una ficha: reemplazar el PDF con el nombre correcto y correr `datos`; luego `python tools/build_pages.py`.
- Notas: la ficha J-275 es de 2025 (las demás, 2026). La ficha J509 no indica la capacidad de personas. En LIO el peso lleno (2.219 kg) viene igual en la ficha del fabricante y en la de AquaBruma, pero no cuadra con 350 kg + 1.300 L.

## Enchape, acabado y luces de cada spa (simulador)

Cada spa tiene, en su panel de «Extras»:
- **Enchape exterior** (`spas[i].skin`): igual que la terraza (por defecto en los spas elevados y empotrados), igual que el borde de la piscina (por defecto en los spas dentro de la piscina) o uno de los bordes y pisos del catálogo. Antes el spa tomaba siempre la piedra del borde (o travertino si no había borde) y no combinaba con la terraza.
- **Acabado interior** (`finishSpa`): piso, banca y paredes del spa, con la misma lista de materiales que la piscina («Revestimiento» → aplicar a «Spa»). Con «Todo» se aplica también al spa.
- **Luces** (`spas[i].light`): como la piscina, apagadas, blanco cálido, azul o color cambiante; se ven al atardecer y de noche. En los spas dentro de la piscina las luces siguen siendo los puntos de luz de «Agua y luz».
- El resumen y el mensaje de cotización incluyen el enchape y la luz de cada spa.

## Spa PW AZU (BD-004)

Agregado al catálogo de Spas PW: 7 personas, 220 × 220 × 90 cm, 1.400 L, 37 chorros (datos de su ficha de AquaBruma, `fichas-tecnicas/pw/Ficha técnica PW BD-004 AZU.pdf`). Solo hay fotos en color White (6: 2 de producto con fondo transparente y 4 de detalle) y no tiene foto de ambiente. Las fotos fuente están en `texturas-nuevas/Spas PW/BD-004 AZU/BD-004 WHITE BLACK/`.
- Para agregar o actualizar una sola referencia sin tocar las demás: `MERGE=1 ONLY=BD-004 python tools/build_pw.py` (usa el Python con numpy/PIL/scipy) y luego `python tools/build_pages.py`.
- Con un solo color, el texto del modelo dice «Disponible en un solo color».

## Diseña tu sauna: más realismo, frente uniforme y fotos nuevas

- **Frente uniforme** (`src/sauna/layout.js`): la puerta y los vidrios llegan siempre a la misma altura, con un dintel fijo de 12 cm. Al subir el alto de la sauna crecen juntos y ya no queda un tramo de madera encima de la puerta. Con «Frente de vidrio completo» la puerta va siempre en una esquina (pegada al marco; «Centro» ya no se ofrece) y el resto es un vidrio corrido en paños iguales de hasta 1,2 m, sin franjas angostas. Los enlaces viejos con puerta al centro y frente de vidrio pasan a la derecha (`normalize`).
- **Madera** (`src/sauna/materials.js`): tablas machihembradas dibujadas con veta, nudos, juntas de testa y ranuras, con mapa de relieve (normales). Se dibujan una vez por madera y se comparten entre escenas.
- **Detalles** (`src/sauna/scene.js`): bancas y tarimas de tablillas con juntas y estructura, zócalo oscuro, esquineros, cubierta con volado, puerta con manija larga de acero, bisagras y umbral, estufas con ranuras, cesta y piedras de roca, focos con aro, termo-higrómetro de dos esferas, cubo con cucharón, toalla, vidrio con reflejos.
- **Luz**: oclusión ambiental en las esquinas (GTAO) y brillo (bloom) suaves, sombra de contacto bajo la cabina, fondo degradado. Si el equipo va lento (más de 70 ms por imagen de forma sostenida) se apagan solos.
- **Fotos de las secciones**: `img/configurador-promo-v2.jpg` (piscina al atardecer, hecha en el simulador) y `img/sauna-promo-v2.jpg` (sauna de noche). Llevan `-v2` para saltarse la caché de 30 días de las imágenes; para cambiarlas otra vez, usar un nombre nuevo.

## Spas Jacuzzi con datos y filtros, como los PW

- Las tarjetas de los Jacuzzi muestran capacidad, medidas, agua y chorros con íconos y los puntos de color del acrílico (los nombres salen de cada ficha; el tono de cada punto es aproximado: `JZ_HEX` en `catalogo-data.js`). El detalle trae los mismos datos en grande, con pesos y los colores del acrílico por nombre.
- Los datos salen de `fichas-data.js` (`stats`, `dots`): `python tools/build_fichas.py datos` los lee de los PDF (capacidad siempre como «N personas»).
- Filtros de personas, consumo de agua y chorros en el catálogo de Spas Jacuzzi (`pwBar`, con rangos propios `FTH`/`JZ_SYM_GROUPS`: agua ≤ 1.000 / 1.000–1.500 / > 1.500 L y chorros ≤ 30 / 31–45 / 46+). Con un filtro activo se ven los modelos de todas las colecciones; sin filtros vuelve la vista por colecciones. Los modelos sin el dato (el J509 no trae capacidad) no salen al filtrar por ese dato.
- El CSS de Tailwind se compila: tras usar clases nuevas, `npm run build:css` (el script ahora usa `npx`).

## Sauna: infrarrojos nuevos, objetos que se mueven y módulo más rápido

- **Infrarrojos** (`IR_TYPES` en `src/sauna/catalog.js`, estado `irType` + `irCount`): ninguno, paneles de carbono (marco de madera y rejilla de listones con el brillo detrás), cerámicos (módulo angosto con reflector y cinco resistencias) y espectro completo (panel con dos lámparas de luz roja). De 1 a 3 módulos; de noche el brillo sube. Los diseños viejos con `infrared: true` pasan a paneles de carbono (`normalize`).
- **Objetos que se mueven** (`pos` en el estado, se guarda en el enlace y en los diseños guardados): estufa (de pie, de leña o mural), cubo, toalla, termo-higrómetro y cada módulo infrarrojo. Se arrastran en la vista 3D; se acomodan solos sobre el piso, las bancas o las paredes (la estufa de pie no entra en las bancas y su barandilla solo aparece en los lados libres; la mural y los infrarrojos saltan de una pared a otra). Botón «Volver a la ubicación original». El cálculo está en `computeLayout` (`items`) y el arrastre en `SaunaScene` (`initDrag`).
- **Velocidad** (medido en una Intel UHD): de 819 a 143 llamadas de dibujo y de 216 mil a 45 mil triángulos, porque las piezas fijas se juntan por material (`put`/`flush`). Solo se dibuja cuando algo cambia (antes era sin parar), la sombra se recalcula solo cuando cambia la escena, y la sombra de esquinas y el brillo se aplican cuando la imagen queda quieta (al mover la cámara se dibuja sin ellos: ~18 ms por imagen en vez de ~47). Si la imagen de alta calidad tarda más de 140 ms tres veces, esos efectos se apagan solos. Las texturas de madera se generan ~2 veces más rápido.

## Colores del catálogo con más presencia y agua cristalina

- **Selector de colores** (`jzPicker`/`colorCol` en `index.html`, estilos `.cp-*` en `site.css`): en el detalle de los Jacuzzi hay dos columnas, «Gabinete» y «Carcasa», con un cuadro de color y su nombre (los nombres salen de cada ficha: `gabinete` y `acrilico` en `fichas-data.js`; los tonos y texturas son de referencia, `JZ_CAB`/`JZ_HEX` en `catalogo-data.js`). La elección va en el mensaje de cotización, sin recargar el visor 3D. En los spas PW la columna «Carcasa» cambia las fotos y «Gabinete» muestra el negro fijo.
- **Agua** (`WATER_FRAG` y `WATER_SIMPLE_FRAG` en `src/configurador/scene.js`, `flowMaterial` en `features.js`): sin espuma (se quitaron las burbujas del spa, la espuma y las salpicaduras al pie del Sin Fin y de la cascada, y el cuello de cisne), láminas y chorros casi transparentes, olas más suaves y superficie mucho más transparente (se ve el fondo; solo se vuelve espejo al mirarla de lado), con cáusticas un poco más marcadas en el fondo.

## Marca de agua en lo que se descarga

- **Imágenes de los simuladores** (`src/watermark.js`, usado por `capture()` de `src/configurador/ui.js` y `src/sauna/ui.js`): el logo de AquaBruma (versión clara y oscura, `aquabruma-logo.png` y `aquabruma-logo-dark.png`) se repite en diagonal sobre toda la imagen y hay un logo firme abajo a la derecha, encima de la franja con los datos del diseño. Si el logo no carga, se usan las letras «aquabruma».
- **Fichas técnicas en PDF**: se publican sin marca de agua (decisión del cliente); solo se les baja el peso de las fotos.

## Comparador de spas: PW y las dos marcas

- Los spas PW tienen botón «+ Comparar» en la tarjeta y en el detalle, igual que los Jacuzzi. Se pueden comparar dos PW, dos Jacuzzi o uno de cada marca. La selección se conserva al pasar del catálogo de Jacuzzi al de PW (`open()` solo la borra al abrir otras categorías) y la barra inferior muestra la foto y el nombre de cada uno.
- La vista de comparación (`compareHTML` en `index.html`) usa los datos de las fichas (`stats`): marca, colección o referencia, año (Jacuzzi), capacidad, medidas, agua, chorros, pesos, colores de carcasa, gabinete y cómo se ve (visor 3D o fotos). Las diferencias salen resaltadas. Cada columna trae «Ver ficha» (también de la otra marca) y la ficha técnica en PDF; «Personalizar en 3D» solo para Jacuzzi.

## Escaleras y spa dentro de la piscina

Con un spa dentro de la piscina, la escalera se mide contra el spa igual que con una playa: el primer peldaño queda a la altura del spa y el recorrido de los peldaños no pasa de la profundidad del spa. En piscinas rectangulares y en L esto ya funcionaba (`layouts()`, `refFor`); ahora también en las curvas, donde la escalera va en un saliente (`makeNicheStairs`, `nicheSpa`/`nicheTread`).

## Medidas más amplias

Se ampliaron los topes de los controles (`RANGES` en `src/configurador/ui.js` y `src/sauna/ui.js`): piscina hasta 30 × 16 m y 4 m de profundidad; escalera hasta 16 m de ancho y 10 peldaños; playa hasta 30 m de largo, 3,8 m de alto y 3 m hacia el agua; spas de 1,2 a 6 m; uniones de piscinas hasta 12 m; saunas hasta 8 × 8 m y 3,2 m de alto. Probado con todos los ambientes. El tope de los spas también está en `spaHalf` (`scene.js`).

## Buscador del sitio

- Una lupa en el encabezado (también `/` o `Ctrl+K`) abre un panel centrado con una sola barra (`buscador.js`, estilos `.aqs-*` en `site.css`). Busca en los spas Jacuzzi y PW (nombre, medidas, capacidad, litros, chorros), en el **texto de las fichas técnicas** (muestra el fragmento con lo buscado resaltado y el botón de la ficha en PDF) y en las secciones y herramientas del sitio. Entiende «6 personas», «más de 1000 litros», «40 chorros», tolera tildes y errores de tipeo («jacusi», «inflarojo») y, si no hay resultados, ofrece escribir a un asesor por WhatsApp con la búsqueda ya redactada.
- Los datos están en `search-data.js` (generado por `python tools/build_search.py` a partir del catálogo y de los PDF de `fichas-tecnicas/`); se cargan solo la primera vez que se abre. **Después de cambiar el catálogo o las fichas hay que volver a correr `tools/build_search.py`** y luego `tools/build_pages.py`.
- Abrir un spa desde el buscador usa `AQCatalog.openProduct(categoría, id)` (index.html); en las páginas internas lleva a `/?catalogo=…&producto=…`.

## Tutoriales de los simuladores
- Al abrir **Diseña tu piscina** o **Diseña tu sauna** aparece una ventana emergente con un tutorial corto (7 pasos, ~5 s cada uno): capturas reales del simulador con un cursor animado que muestra los controles y herramientas (estilo, medidas, acabados, extras que se arrastran, luces, descargar la foto). Se cierra con la **X**, la tecla **Esc** (solo cierra el tutorial, no el simulador), tocando fuera o con «Saltar». Tiene pausa, atrás/siguiente y flechas del teclado.
- Sale una vez por visita; con «No volver a mostrar» se recuerda en el navegador (`aq-tuto-off-pool` / `aq-tuto-off-sauna`). El botón **?** de la barra superior del simulador lo vuelve a abrir.
- Código: `tutorial.js` (datos de las escenas + reproductor, `window.AQTuto`), estilos `.tt-*` en `site.css`, imágenes en `img/tutorial/` (`pool-1a/1b…`, `sauna-1a/1b…`: cada paso tiene su captura de «antes» y de «después» tomadas del simulador real con la misma cámara; en `tutorial.js` se declaran como `imgs: [antes, después, …]` y cada clic del cursor funde la siguiente). Para cambiar un paso se edita su escena en `tutorial.js`; si se tiene un video MP4 real se puede reemplazar el reproductor por un `<video>` en ese mismo contenedor.
- No hay tutorial para el catálogo de spas (decisión del cliente: solo simuladores).
- **Música ambiental:** el tutorial reproduce una música suave generada en el propio navegador con Web Audio (`Music` en `tutorial.js`: acordes lentos Do maj7 · La m7 · Fa maj7 · Sol 6, campanitas esporádicas y reverberación). No usa archivos de audio ni música de terceros, así que no hay derechos que gestionar. El botón de altavoz junto a los controles la silencia (se recuerda en `aq-tuto-music`); se desvanece al cerrar y se pausa si se cambia de pestaña. Para usar una pista propia/licenciada, reemplazar `Music` por un `<audio>`.

## Escalera más ancha y accesos rápidos en la vista 3D
- **Escalera de pared a pared (2026-12-02, v=20261202g):** el tope del deslizador ahora es el espacio real disponible (`layouts().stairs.cap`: el largo completo del lado, menos lo que ocupen un spa interior, una playa o una unión), así que la escalera llena el muro sin los huecos de antes (con una piscina de 4 m llega a 4,0 m). En piscinas de esquinas suaves u orgánicas la escalera va en un nicho y sigue limitada a «ancho − 0,1 m».
- **Ancho de la escalera:** el tope ya no es «ancho de la piscina − 0,1 m». Ahora es el largo real del lado donde está la escalera (`Configurator.stairsCap()` en `src/configurador/ui.js`). En los extremos llega casi al ancho completo (3,95 m en una piscina de 4 m) y se agregaron las opciones **«Lado largo, al frente»** y **«Lado largo, al fondo»** (`STAIR_ENDS`), donde puede ser tan ancha como el largo de la piscina (hasta ~29 m).
- **Íconos de acceso rápido:** sobre la vista 3D hay botones con una paleta de color anclados en el piso de la **terraza**, las **paredes de la piscina** y las **paredes de cada spa** (`hotAnchors/hotScreen` en `scene.js`, `placeHots/hotEdit` en `ui.js`, estilos `.cfg-hot` en `configurador.css`). Un clic abre el panel directamente en el lugar correcto: «Borde y terraza» (con la sección Terraza a la vista) o «Revestimiento» con «Aplicar a» ya en paredes o spa (y el spa elegido).

## Panel de revestimiento rediseñado y sin marcos en los objetos
- **Revestimiento** (paso 3 del simulador de piscinas): interruptor «Igual en todo»; lista de partes (piso, paredes, escalera, spa) con su muestra y su acabado actual; material en tarjetas con muestra; colores con el filtro de colección en pequeño; y el texto técnico del material detrás de «Ver detalles técnicos». Estilos `.cfg-part`, `.cfg-mat`, `.cfg-fam`, `.cfg-more` en `configurador.css`; lógica en `renderBody()` (`acabado`) y las acciones `target`, `partsall`, `ftype`, `fam`.
- **Sin líneas blancas alrededor de los objetos:** se quitó el marco (`Box3Helper`) que aparecía al pasar el mouse o arrastrar en el simulador de piscinas (`drag.js`) y en el de saunas (`scene.js`); el cursor de «mano» sigue indicando que se puede mover.
- **Tutorial de piscinas** (8 pasos): el paso de revestimiento muestra el panel nuevo y hay un paso nuevo, «Cambios rápidos con un toque», con los íconos de paleta (`hot()` y `.tt-hot` en `tutorial.js`/`site.css`, imágenes `pool-h1..h3`).

## Spa sobre la terraza y ancho de la playa (v=20261202h)
- **Spa elevado:** por defecto ya no se viste con el piso de la terraza; usa el revestimiento interior del spa (el de «Paredes»/«Spa» del paso Revestimiento). En el selector de enchape del spa hay una opción nueva «Igual que el interior del spa» (`interior` en `spaStone()` de `scene.js`) y se puede seguir eligiendo «Igual que la terraza», el borde o cualquier otro material. Los spas empotrados siguen llevando el piso de la terraza y los de dentro de la piscina el borde.
- **Ancho de la playa:** nuevo control «Ancho de la playa (hacia el agua)» (`playaDep`, de 0,5 m hasta el ancho del lado menos 0,4 m). Si no se toca, se mantiene el cálculo automático. La escalera sigue adaptándose a la playa.

## Enchapes que no se sobreponen (v=20261202i)
- Las piezas que tocan un muro (escalera de pared a pared, playa y los remates del canal Sin Fin) ya no dejan dos caras con enchapes distintos en el mismo plano, que se veían como rayas o parpadeos: la escalera y la playa se meten 3 cm dentro del muro que tocan (quedan ocultas tras él) y el remate del canal termina donde empieza la pilastra de la esquina (`make_stairs`, `make_playa` y `buildInfinity` en `scene.js`).

## Estilos de inicio nuevos y objetos que se giran (v=20261202k)
- **Cinco estilos de inicio** (`PRESETS` en `src/configurador/catalog.js`), pensados como combinaciones de diseño de exteriores y sin maderas en la terraza: **Moderna** (porcelanato antracita, travertino blanco, agua azul profundo), **Sin Fin** (membrana arena, porcelanato beige, agua turquesa, frente al mar), **Mediterránea** (mosaico azul zafiro, travertino blanco, esquinas suaves), **Resort** (L con spa, mosaico verde Bali, borde de piedra, porcelanato gris) y **Natural** (forma libre, mosaico arena, borde de piedra, entre montañas). Cada uno trae también su escenario (`env`).
- **Giro desde la vista 3D:** al tocar un objeto aparecen dos botones ↺ ↻ (o la tecla **R**, **Mayús + R** para el otro lado). En el simulador de piscinas giran las tumbonas (`pos.loungers.r`), las saunas traídas (`saunas[i].r`, de 90° en 90°) y los spas cuadrados (cambian largo por ancho). En el de saunas giran la estufa de piso, el cubo y la toalla (`pos[id].r`). Código: `select/selectedScreen` en cada `scene.js`, `canRotate/placeRot/rotateSelected` en cada `ui.js`, estilos `.cfg-rot` en `configurador.css`.

## Fondo del spa elevado (v=20261202l)
- El fondo del spa sobre la terraza quedaba 12 cm por debajo del piso de la terraza, así que a través del agua se veía el piso de la terraza. Ahora el fondo queda por encima (`make_spa` en `scene.js`) y muestra el revestimiento del spa. Además, el enchape de los spas redondos se enrolla alrededor del cilindro (sin la raya vertical que dejaba la proyección por ejes).

## Porcelánicos con las muestras del proveedor (v=20261202m)
- El material «Porcelanato» del revestimiento ahora usa los 40 porcelánicos del catálogo que envió el cliente, organizados por colección (Urban, Marble, Travis, Cronos, Materia, Selene, Petra, Zarci, Arizona, Ordesa, Rodeno y Ocean) con filtro por colección. Fotos y miniaturas recortadas de las muestras en `img/texturas/porcelanato/` (`<id>.jpg` y `<id>-t.jpg`); lista en `src/configurador/porcelanato.js`.
- En 3D cada porcelánico se dibuja como piezas de 60 cm con junta (`tileFromImage` en `textures.js`: 2 × 2 piezas espejadas para que no se note el corte). Las terrazas «Porcelanato gris/beige» usan Cronos Gris y Petra Beige, y se agregaron las terrazas de porcelánico blanco (Urban Blanco), mármol Carrara, arena (Arizona) y antracita (Petra).
- Los diseños guardados con los porcelánicos anteriores (`cemento`, `marmol`, `beige`, `antracita`) se convierten solos al equivalente nuevo (`normalize()` en `catalog.js`).

## Muros de piedra del entorno «Mar» y escaleras a los extremos (v=20261202o)
- Los muros de piedra del entorno «Mar» con borde Sin Fin quedaban pegados al plano de las paredes de la piscina (cara con cara) y su enchape de piedra se mezclaba con el de las paredes. Ahora quedan separados 6 cm, y el cierre bajo la esquina siempre queda por debajo del fondo aunque la piscina sea muy profunda (`mar()` en `environment.js`). Se verificó con rayos desde el interior de la piscina en los cuatro entornos, con y sin Sin Fin, en piscinas rectangulares, en L, anchas y profundas.
- **Escaleras siempre en un extremo:** al arrastrarla o elegirla, la escalera se pega al extremo más cercano del lado, nunca a medio camino (`layouts()` y `dragTo()` en `scene.js`). Se quitó la opción «Centro» de la posición y los diseños viejos con «Centro» pasan a «Esquina».

## Enlaces compartidos que no se arrastran (v=20261202p)
- Al abrir un enlace compartido (`?diseno=…` del simulador de piscinas o `?sauna=…` del de saunas), el diseño se abre una sola vez y el parámetro se borra de la dirección (`index.html` y `page.js`). Antes se quedaba en la URL y se arrastraba al navegar por el catálogo u otras secciones.
