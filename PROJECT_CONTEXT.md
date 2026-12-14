# Contexto y memoria del proyecto

Fecha del traspaso: 7 de diciembre de 2026.

## Actualización de la versión de amigos — 7 de diciembre de 2026

### Estado posterior: primeras cartas
- 14 de diciembre: el usuario confirma que **ya están todos**. El aviso de pendientes se sustituye por «Mucho pinche alboroto. ¡Pero ya están todas!».
- 14 de diciembre: añadido **Pedrito** desde `Barriles_de_cerveza.docx`. Dos opciones sin precios: revisar barriles alemanes/belgas de 5 L en Chedraui (tres fotos de ejemplos, incluida una referencia neerlandesa) o paquete de dos lámparas solares SOLIQILIN blancas con enlace de Mercado Libre. Cuatro fotos y fuentes documentadas.
- Corrección de Jimenita: el antifaz debe ser **igual al de la foto**, no un modelo a elegir.
- Nombres visibles corregidos por el usuario: **Clau** (antes Claudia) y **Nat** (antes Natalia). Los identificadores y archivos mantienen sus nombres originales.
- 10 de diciembre: incorporadas Natalia, Jimenita y Angelito desde `Lista_de_regalos_Natalia_Jimenita_Angelito_final.docx`, con 19 imágenes. Natalia: tres productos con enlaces; Jimenita: cuatro ideas, prioridad funda **iPhone 17** (corrección del usuario al documento, que decía iPhone 7), aromas frescos y agenda 2027; Angelito: seis ideas, funda iPhone 17 Pro y exclusiones Virus/UNO No Mercy. Estos dos últimos no tienen enlaces. Sin precios; aviso de cartitas pendientes conservado.
- Corrección vigente: `Lista_de_regalos_Joseph_Claudia_Bubu (1).docx`. Diez JPG cuadrados sustituyen las nueve imágenes iniciales. Matcha tiene una imagen por alternativa; pijama de satén y manga corta. Se aclaran discrepancias de las fotos de Joseph: reloj verde en imagen pero pedido blanco; audífonos NC01H claros en imagen pero pedido NC02H negro si sigue en descuento.
- Añadidas también Joseph, Claudia y Bubu desde `Lista_de_regalos_Joseph_Claudia_Bubu.docx`, con tres opciones por persona y nueve imágenes. Claudia tiene dos enlaces alternativos para el kit de matcha.
- No mostrar precios por petición del usuario. Joseph: talla G, negro/gris/beige; audífonos solo si siguen en descuento. Claudia: pijama XL rosa oscuro. Bubu acepta maleta similar negra y cualquiera de Pura Pinche Fortaleza Cómics.
- Andy y Jhose tienen cuatro opciones cada uno, con los enlaces cortos asignados por el usuario.
- Nombres, características y ocho fotos incorporados desde `Productos_Jhose_y_Andy.docx`. Procedencia y limitaciones registradas en `assets/regalos/SOURCES.md`.
- Las fotos ilustrativas están identificadas como tales; no se presentan como comprobaciones de los productos exactos.
- El aviso «Mucho pinche alboroto. ¿Y las demás cartitas?» permanece visible aunque haya participantes.
- Saludo y cubierta: amigo secreto. Despedida: «Con cariño».
- Portada: MASTURBANDA en una línea, (y novios) debajo, «Intercambio 2026». Pie solo con corazón.
- La primera personalización se publicó en el commit `876a590`; estas cartas y ajustes posteriores aún son locales.

- Identidad confirmada: **MASTURBANDA (y novios)**. El usuario autorizó humor vulgar y pidió conservar la estética.
- Se personalizaron portada, buzón, saludos de las futuras cartas y pie con albures navideños.
- Por petición expresa se eliminaron todos los artículos de participantes familiares de `index.html`, incluidas listas, enlaces y presupuestos. El buzón está vacío; no hay participantes ficticios.
- Las imágenes heredadas siguen archivadas en assets, sin mostrarse. La documentación familiar de abajo es histórica, no el contenido vigente del HTML.
- Participantes nuevos, deseos, presupuesto, fecha y lugar siguen pendientes.
- Cambios locales; publicar solo cuando el usuario lo solicite.

Este documento resume requisitos, decisiones confirmadas, funcionamiento, contenido y pendientes del chat de desarrollo. Es contexto de trabajo, no una transcripción. La implementación y los datos de `index.html` son la fuente vigente de los detalles.

## 1. Objetivo y variantes

Sitio para un intercambio navideño: cada participante tiene una postal que se abre para consultar sus deseos, imágenes y referencias de compra. La mayoría lo verá desde un celular.

### Sitio original: familia
- Carpeta: `C:\Users\Ángel Aldaz Carrillo\Desktop\INTERCAMBIO_2026`.
- Repositorio: https://github.com/AngelAldaz/INTERCAMBIO_2026
- Web: https://angelaldaz.github.io/INTERCAMBIO_2026/
- Rama: `main`. GitHub Pages: rama `main`, carpeta `/`, sin build.
- Último commit publicado antes del traspaso: `5fdb5a9`, color negro o azul marino de la bolsa de Yolanda.

### Copia solicitada: amigos
- Carpeta objetivo: `C:\Users\Ángel Aldaz Carrillo\Desktop\MASTURBANDA_INTERCAMBIO_2026`.
- Repositorio: https://github.com/AngelAldaz/MASTURBANDA_INTERCAMBIO_2026
- URL propia: https://angelaldaz.github.io/MASTURBANDA_INTERCAMBIO_2026/
- El usuario pidió una copia de lo actual, con contexto suficiente para abrir otro chat y cambiar diseño y participantes.
- El usuario ya creó el nuevo repositorio. Se debe usar un repositorio Git independiente, no una rama ni un worktree conectado al repositorio familiar.
- La copia inicial conserva el contenido familiar como punto de partida. Esos nombres, deseos, presupuesto y excepciones NO constituyen confirmación para el intercambio de amigos. Reemplazarlos cuando el usuario dé sus datos.
- No eliminar automáticamente participantes ni imágenes de la copia al iniciar un chat: el usuario pidió copiar primero y editar después.
- Los dos despliegues deben seguir siendo independientes.

## 2. Tecnología y archivos

No hay `package.json`, framework, API, backend, autenticación, editor visual, sorteo ni persistencia de deseos. Todo el contenido se escribe en código.

| Archivo | Función |
| --- | --- |
| `index.html` | Página, árbol SVG, 13 artículos de participantes originales, diálogo compartido |
| `styles.css` | Estilos base, tarjetas de respaldo, tipografía Bricolage, responsive y diálogo |
| `christmas.css` | Mundo navideño definitivo y overrides: Lilita, colores, luces, sellos, movimiento, invitación a bajar |
| `postcards.js` | Orden alfabético, postales generadas, apertura y cierre, nieve y luces |
| `assets/fonts/` | Bricolage y Lilita alojadas localmente, licencias OFL |
| `assets/regalos/` | Fotos de referencia; `SOURCES.md` registra procedencia |
| `assets/favicon.svg` | Icono de regalo |
| `.nojekyll` | Publicación estática sin procesamiento de Jekyll |
| `AGENTS.md` | Entrada de instrucciones para nuevos chats/agentes |
| `PRODUCT.md`, `DESIGN.md` | Contexto de producto y sistema visual |
| `DEPLOYMENT.md` | Identidad del repositorio y procedimiento de publicación |

`christmas.css` se carga después de `styles.css`; ante una diferencia, manda la cascada real. Hay reglas históricas no usadas: `.holiday-note`, `.wax-seal`, `.seal-tree`, `.brand`, `.letter-end`. No confundirlas con elementos actuales ni restaurarlas.

## 3. Decisiones del usuario que se deben conservar

- HTML/CSS estáticos y JavaScript ligero, publicación sencilla en GitHub Pages.
- Diseño inicialmente de tarjetas verdes; el usuario pidió hacerlo más caricaturesco y nostálgico con menos palabras.
- Referencias: ilustración navideña, árbol con regalos, luces antiguas, postales y nieve. No interfaz corporativa.
- Nieve visible y animada durante toda la navegación.
- Guirnalda de focos fija arriba, siguiéndote al desplazarte, colores cambiantes y brillo cálido.
- Movimiento perceptible en tarjetas antes de abrirlas, no solo al pasar el cursor.
- Apertura evidente como una carta: acercamiento, giro y cubierta que se despliega.
- El sello circular con una S fue rechazado. También se rechazó el árbol plano dentro del sello circular. Se aprobó una estampilla rectangular antigua, con arbolito a color, nieve y borde decorativo.
- Se sustituyó «Querido Santa» por «Querido amigo secreto» en título, saludo y postales.
- Se eliminó el logotipo/texto «intercambio 2026» del encabezado.
- Control compacto con iconos pausa/play: «Pausar magia» / «Activar magia».
- Se eliminó «Un intercambio lleno de ilusión» y el botón «Abrir el correo». Ahora hay una invitación debajo de la escena: «Por aquí están las cartitas» y flecha animada.
- Footer únicamente corazón y «Con mucho, mucho cariño». Sin «Intercambio navideño · 2026» ni «Volver arriba».
- Se eliminaron «Entrega especial · Polo Norte», aviso general de nombres pendientes, «Nos vemos junto al árbol» y «Correo navideño · 2026» dentro de la carta.
- El pequeño sello exterior aún dice «POLO NORTE»: no se pidió quitarlo.
- Cartas ordenadas alfabéticamente por nombre mediante `Intl.Collator("es", { sensitivity: "base" })`.
- Algunas cartas familiares todavía dicen «Santa» en el cuerpo. El cambio anterior se aplicó a títulos, sobres y saludos; no se normalizaron todos los párrafos. Pendiente posible, no restaurar Santa en los títulos.

## 4. Arquitectura de las postales

Cada participante es un `article.person-card`, con:
- `id="persona-N"` y `aria-labelledby="nombre-N"`, únicos.
- Nombre en `h3#nombre-N`.
- `.person-header` e inicial/avatar: respaldo sin JS.
- `.card-body`: mensaje breve, títulos `h4`, `ul.wishlist`, fotos y enlaces, notas `.person-note`.
- `.card-footer`: información de respaldo, oculta en la versión interactiva.

JavaScript ordena los artículos y antepone un `button.postcard-front` a cada uno. `.is-postcard` oculta el header/body/footer originales, pero los datos siguen en el DOM. Al pulsar:
1. Lee el nombre del `h3`.
2. Clona `.card-body` al diálogo; transforma `h4` en `h3`.
3. Rellena «Soy [nombre].» y la firma.
4. Usa `showModal()`, bloquea el scroll y anima la hoja.
5. Añade temporalmente una cubierta con la estampilla y la retira al acabar.

El cierre funciona con X, Escape o pulsando fuera. Devuelve el foco al botón original. `closing` evita cierres superpuestos. Si no hay soporte de diálogo o JS, los deseos originales siguen visibles.

### Tiempos y movimiento
- Acercamiento/giro: 1150 ms; cubierta: 1450 ms; cierre: 180 ms.
- Postales flotantes: 4.8 s, desplazamiento de 9 px, fases distintas.
- Luces: 5.8 s con desfase por foco, 19 focos creados en JS.
- Nieve: canvas fijo, 40 copos móvil / 85 escritorio, DPR limitado a 2.
- Con pestaña oculta se detiene el dibujo y al volver se reinicia.
- Petición explícita: nieve siempre y movimiento activo por defecto. `prefers-reduced-motion` reduce la velocidad de nieve al 55%, pero no apaga automáticamente todo.
- «Pausar magia» pausa animaciones decorativas y omite animaciones de apertura/cierre; la nieve sigue. No volver a vincular `motionPaused` al ajuste del sistema sin consultar: ya causó que el usuario no viera movimiento.

## 5. Contenido familiar confirmado al copiar

Presupuesto familiar: **$500 MXN**. Precios comunicados o capturados son referencias, no comprobaciones de precio/stock actual. Ninguna lista de varios deseos significa necesariamente comprar todo.

| Persona | Deseos y precisiones |
| --- | --- |
| Alexander / Tuny | Bota aguas Volkswagen Gol, 4 piezas con adhesivo; enlace de Mercado Libre |
| Andrea | Algo de Bath & Body Works Stress Relief Eucalyptus Spearmint (eucalipto/hierbabuena) O Twisted Peppermint; fotos son ejemplos, hay más productos como gel/jabón de manos; preguntar opciones. La Isla Mérida u otra tienda |
| Angel | Ajedrez con peso, tablero de vinil y mochila; puede ser otro, piezas profesionales con peso metálico interior; conjunto de piezas aproximadamente 900 g–1 kg, no peso total con tablero. Él aporta diferencia sobre $500 |
| Cecilia | Muñeca Reborn, presupuesto $500; referencia articulada 28 cm con ropa y manta rosa; foto local y enlace |
| Dani | Clinique Almost Lipstick Black Honey oscuro 1.9 g, Sephora/Chapur o enlace; perfume Peony P7 morado, también Sephora; chanclas Adidas Adilette Aqua negras talla **24**, no 4; Skwinkles |
| Jime | Lámpara Cosmo de $480: verde olivo arriba y rosa en base exactamente como foto; kit skincare rosa/azul claro/amarillo pastel en Todomoda/H&M; HAUS Anhelo vidrio beige 13 cm ($201.75 referencia); HAUS cerámica amarillo 11 cm ($194.25); Real Techniques Face Base Set 4 brochas naranja ($479) |
| Mariana | Cepillo secador 5 en 1 oro blanco, 1000 W, 5 accesorios, iones negativos y 3 velocidades, referencia $370 y Amazon; BISSÚ bálsamo 04 Mermelada de Zarzamora 15 g; BISSÚ tinta 04 Grosella |
| Nora | Funda rosa Redmi Note 12 Pro **5G**, espejo/soporte, referencia $179; tote roja Amazon primera opción; bandolera café oscuro únicamente como reemplazo si no hay roja. Ya se retiró el aviso de carta incompleta |
| Profe | Polo K-Swiss PS006 negra con detalles azules, talla XL, foto y enlace |
| Renato | MEGA BLOKS First Builders bolsa azul 80 bloques grandes; figuras Spidey, Miles Morales y Ghost-Spider estilo infantil. Foto local de bloques es ilustrativa, no paquete exacto |
| Silvana | Dúo Haunting Adeline del enlace; indicó $649, aporta $149 de diferencia; presupuesto de quien regala sigue $500 |
| Silvano | Tarjeta **física** Google Play $500 MXN comprable en OXXO; sin enlace de compra. Foto oficial OXXO es de $100, aclarado como presentación de referencia, no alterar foto para simular $500 |
| Yolanda | Tarjeta H&M, cinturón azul marino, bolsa casual **negra o azul marino**, mediana a chica, para fines de semana |

Los enlaces exactos y fotos por persona están en `index.html` y `assets/regalos/SOURCES.md`. No cambiar por productos parecidos por suposición.

## 6. Imágenes y referencias

- Se aceptan JPG, PNG, WebP y AVIF. AVIF funciona en navegadores modernos y en la comprobación con Chromium.
- `img.gift-photo`: ancho adaptable, alto máximo 240 px, `object-fit: contain`, nunca recorta producto.
- `.gift-reference-wide`: variante de hasta 360 px para la Reborn.
- Los atributos `width`/`height` mantienen proporciones y evitan saltos.
- Nombres con espacios, doble espacio o acentos existen, especialmente AVIF de Jime. Las URLs HTML usan codificación `%20` y `%C3%A1`; respetar mayúsculas/minúsculas en GitHub.
- Si la imagen se pegó al chat pero no existe como archivo, no afirmar haberla añadido. Pedir guardarla en assets o una ruta local. No buscar archivos ajenos al proyecto por defecto.
- Mercado Libre bloqueó consultas automáticas. No inventar URLs de imágenes. Amazon permitió extraer la imagen de la funda de Nora.
- Los archivos AVIF de Dani se convirtieron a PNG con FFmpeg. Otras fotos AVIF se usan directamente.
- Fotos faltantes en la base: Silvana y Alexander/Tuny, y el cepillo de Mariana. No se prometió que tuvieran imagen; existen enlaces y descripción.

## 7. Edición y validación

1. Leer estado y remoto Git; conservar cambios existentes.
2. Editar HTML de la persona, manteniendo datos exactos.
3. Añadir fotos reales y su procedencia.
4. Los IDs no se renumeran por orden alfabético; JS ordena automáticamente.
5. Probar la carta modificada y las imágenes. Para rediseños, revisar celular y escritorio.
6. `git diff --check`, revisar diff, commit y push solo cuando corresponda.

En esta máquina hay Node y Playwright resoluble desde el directorio del usuario, pero no son dependencias del sitio. También FFmpeg. El script histórico `.impeccable/check.cjs` del proyecto familiar tiene una aserción obsoleta de 6 participantes; no ejecutarlo sin actualizar. No copiar sus capturas como evidencia de la variante.

Con movimiento infinito, Playwright puede informar «element is not stable». Pausar o usar clic forzado en pruebas, sin eliminar la animación real. Esperar solo animaciones finitas, o comprobar que ya no exista `.letter-cover`. Para imágenes `loading=lazy` fuera de pantalla, hacer scroll o establecer `loading="eager"` en la prueba y llamar a `decode()`.

## 8. Despliegue y continuidad

GitHub Pages admite un sitio por repositorio. Se eligieron dos repositorios para tener URLs y despliegues independientes. Consultar `DEPLOYMENT.md`, no deducir el remoto a partir del nombre que quedó en el HTML.

GitHub CLI (`gh`) no estaba en PATH. El push funcionó con el administrador de credenciales de Git. Se activó Pages vía API GitHub usando esa credencial en memoria; nunca se imprimió ni guardó el token en el proyecto. Si es necesario, usar Settings → Pages como alternativa. No incluir credenciales en documentación.

No hacen falta cambios de dominio, workflow de Actions propio ni build. Un push a `main` activa el despliegue una vez habilitado Pages. Puede tardar unos minutos. Mantener mensajes de estado honestos: «subido, despliegue iniciado» no equivale a «sitio verificado».

## 9. Primeras tareas del próximo chat en la copia

- Confirmar identidad, presupuesto y participantes del grupo de amigos.
- Cambiar solo el diseño/contenido solicitado usando la misma base.
- Sustituir los participantes familiares cuando haya datos, sin tratarlos como integrantes del grupo.
- Si se eliminan fotos, comprobar antes que no estén referenciadas.
- Mantener documentación de decisiones nuevas y destinos de publicación actualizada.
