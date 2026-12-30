# Idenza · Diseño móvil 11.2
**Decisión pendiente de Jack · candidata local · 30 dic 2026**

## Decisión de diseño
La portada explica la oferta de diseño web antes de mostrar el trabajo de Miraflores. Una única pantalla con una selección real de productos sustituye a los dos dispositivos superpuestos. La acción principal abre el diagnóstico. Ver proyectos permite evaluar el trabajo sin completar un formulario.

En móvil, tres filas sobre tinta comparan servicios, catálogo y tienda. Se mantiene la cotización anual personalizada y el enlace de cada opción. Las cinco fichas se abren desde una lista con miniaturas. El método, la presentación del fundador y el pie ocupan menos espacio. Se preservan las fichas completas y las condiciones comerciales.

## Cómo se eligió
- UX, dirección de arte y visitante simulado revisaron capturas del inicio 11.1. Señalaron la escala del doble dispositivo y el tiempo necesario para recorrer los bloques repetidos.
- Tres perfiles nuevos recibieron capturas anónimas en orden variable. Dos prefirieron el teléfono grande de A. El perfil comercial prefirió el título lateral de B y pidió aclarar el diagnóstico. Los tres eligieron el listado compacto de B. La versión final combina esas decisiones y explica qué ocurre al completar el formulario. La combinación final no se sometió a otra votación. Son simulaciones, sin evidencia de conversión ni validación humana.
- Arquitectura revisó el alcance y la inclusión de los archivos nuevos. Se agregó una prueba de selección de imagen, petición única de la principal, desplazamiento táctil y foco. La imagen original de presentación se reutiliza en una miniatura visible.
- QA independiente recorrió el menú a 320, 365, 390 y 430 px. El botón mide 44 × 44 px. El logo conserva un área de 85 × 24 px, mejorable. El texto interno de la tienda es pequeño. El pie HTML identifica el caso y da acceso a la ficha sin depender de leer la captura.

## Altura del documento y posición de proyectos
| Ancho | 11.1 en px | 11.2 en px | Proyectos antes → después |
|---|---:|---:|---:|
|320|8179|4000|2238 → 1505|
|360|7988|3949|2177 → 1521|
|390|8014|4017|2225 → 1554|
|430|8029|4037|2257 → 1576|

A 390 px, soluciones empieza en 704 en lugar de 678 px. Se dedican 26 px más a la primera sección. La altura total se reduce un 49,9 %. Las capturas completas a 640, 768, 1280 y 1363 px coinciden byte por byte en Chromium local. No implica igualdad para todos los dispositivos.

## Implementación y procedencia
Base 2c42ac5036875f85626b233da230ef9bb05fb829. Rama fix/plan-11-2. Estilos bajo .home-page y el corte existente de 40 rem. La hoja de 7509 bytes antes de minificar se importa globalmente. Sin cambios de rutas, dependencias, guardias o proveedores.

Miraflores, captura móvil aprobada del Plan 8 de https://florer-a-miraflores.vercel.app/ conservada localmente como flores-final430.png. SHA256 a61bd78a5bc2042c95bae7f1e035b5e67951bcaa2da6017753b2f11138bdb58e. Recorte de 860 × 964 desde (0,422), 650 × 729 en WebP de 48.466 bytes. SHA256 352ee50d738bb9b41a84fe9f0311f5686d09de8fb0e6121c4533bd501faec290.

## Verificación reproducible
- npm run lint -- --max-warnings 0, tsc --noEmit, npm test (65/65, incluidas políticas de release) y npm run build correctos.
- Desde el checkout con dependencias instaladas, usar el build aislado del archivo finalbuild y el servidor winner.mjs en loopback. El servidor bloquea conexiones salientes y simula proveedores. Los scripts de qa usan el puerto 5693.
- python tests/plan112.py 5693 cubre 320/360/390/430/639/640. plan11.py after 5693 cubre ocho anchos. shot.py registra posiciones al cargar fuentes y recorrer las imágenes. En el ZIP, base es 11.1, A y B son alternativas, final es la propuesta combinada.
- plan3b.py comprobó 64 respuestas, incluidos alias, 404 y cinco casos, 15 entradas del mapa y seis esquemas. plan5b.py cta verificó los diez enlaces comerciales sin abrir destinos. plan5c.py touch incluyó 126 muestras de contraste con mínimo 5,65 a 1. No es una certificación integral.
- plan2_ui.py verificó menú, teclado, diálogo y movimiento a 320/390/1280. plan1_mobile.py cubrió 24 secuencias simuladas en 320/390/768/1280. Sin envíos reales. Sin pruebas de Safari físico, rendimiento de campo ni despliegue. La preview 11.1 y la web oficial siguen sin cambios.
