# Cartas para el amigo secreto

## Dirección
Postales navideñas de cada participante, abiertas como cartas mediante un diálogo nativo. Navidad caricaturesca y nostálgica, nieve, árbol y luces visiblemente animados. Personalizada para MASTURBANDA (y novios): título en una línea, tamaño adaptable, albures y humor irreverente. Aviso ilustrado de cartas pendientes que permanece visible debajo de las postales por petición del usuario.

## Sistema visual
- Fondo: `#163f48`; tinta: `#24484a`; papel: `#fff3d9`.
- Acentos: rojo `#ef7867`, verde `#38765a`, amarillo `#f4cc78`.
- Títulos: Lilita One; nombres: Bricolage Grotesque variable. Fuentes locales con licencia OFL.
- Texto: Segoe UI / system-ui.
- Ancho máximo del contenedor: 1240 px en `christmas.css` (sobrescribe los 1328 px de `styles.css`). Rejilla de 3, 2 y 1 columnas a 1050 y 700 px.
- Postales con esquinas de 5 px; encabezado postal, sello decorativo, remitente y acción explícita.

## Interacción
Cada postal es un botón y flota 9 px en un ciclo de 4.8 s. Abre un diálogo con giro y acercamiento de 1150 ms y cubierta desplegable de 1450 ms. Cierre de 180 ms. Escape, botón de 44 px y clic fuera cierran; se devuelve el foco al remitente. Nieve continua en canvas, luces fijas al borde superior que alternan colores con resplandor cálido, estrella que se balancea y regalos que se mueven. Por petición explícita, las animaciones inician activas incluso con movimiento reducido; en ese caso la nieve es más lenta. El botón pausa luces y cartas, no la nieve. Sin JavaScript se muestran las listas directamente.

## Verificación
Comprobado con Chromium a 320, 390, 768 y 1440 px: sin desbordamiento horizontal, apertura, cierre, Escape y devolución del foco. Revisadas capturas de página y carta en móvil y escritorio. Comprobados movimiento reducido y alternativa sin JavaScript.
