# Guía para continuar este proyecto

**Estás en la copia para amigos: `MASTURBANDA_INTERCAMBIO_2026`.**
El remoto debe apuntar exclusivamente a `AngelAldaz/MASTURBANDA_INTERCAMBIO_2026`.
Los nombres familiares del HTML son contenido heredado para sustituir cuando el usuario dé la nueva lista.

Lee primero `PROJECT_CONTEXT.md`, después `PRODUCT.md`, `DESIGN.md` y `DEPLOYMENT.md`.
Estos archivos contienen el traspaso de contexto del chat original. No requieren acceso a aquel chat.

## Reglas de trabajo
- Conversación y textos de interfaz en español. Respuestas breves y orientadas al resultado.
- Página estática: HTML, CSS y JavaScript sin frameworks, npm, compilación, servidor ni base de datos.
- Edita los participantes en `index.html`; no en las postales generadas por JavaScript.
- Conserva el estilo caricaturesco navideño y las animaciones visibles salvo indicación del usuario.
- Mantén buena adaptación a celulares y escritorio, navegación por teclado y fotos sin recortar.
- Usa rutas relativas: el sitio se publica bajo el nombre del repositorio.
- No inventes productos, tallas, precios actuales, disponibilidad, aportaciones de dinero ni enlaces.
- Fotos entregadas en archivos locales: cópialas a `assets/regalos/` y documenta su origen en `SOURCES.md`.
- No confundas el sitio familiar con la copia para amigos. Consulta el remoto con `git remote -v` antes de publicar.
- Publica cuando el usuario lo solicite; editar localmente no publica. Confirma si el push se realizó, sin afirmar que el despliegue terminó hasta verificarlo.
- No añadas subagentes, dependencias ni flujos de aprobación por iniciativa propia.

## Comprobaciones
- Cambios de texto: revisa el diff, identificadores y enlaces.
- Nuevas imágenes: verifica que existan y se decodifiquen en el navegador.
- Cambios estructurales o visuales: comprueba a 320, 390, 768 y 1440 px, apertura/cierre, Escape, devolución del foco y ausencia de desbordamiento.
- Las postales se mueven continuamente: en Playwright puede ser necesario `click({ force: true })` o pausar animaciones antes de interactuar.
- No esperes `finished` de todas las animaciones: varias son infinitas. Filtra por `iterations !== Infinity`.
- No fijes en pruebas la cantidad de participantes; cambia conforme se agregan personas.
