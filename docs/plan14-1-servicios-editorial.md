# Plan 14.1 | Servicios, escaparate editorial

Estado: candidato local verificado; no publicado. Base oficial `680f654f8a70b2642c9cbe2a163588467e83c190` (Plan 13.2.1); iteración de diseño previa Plan 14, árbol `f35784b9dc49f2a00ba2292da30e5e3212587dbd`.

## Decisión de diseño

Tras ver una captura de Plan 14, el propietario indicó que la vista se sentía demasiado saturada. Los especialistas UX y arte identificaron como causa la acumulación de seis contenedores blancos con bordes, títulos, descripciones, leyendas y CTA «Ver servicio» repetidas, más los dos accesos iniciales enmarcados. No era necesario reducir la cantidad de servicios ni reemplazar los ejemplos auténticos.

Se prototiparon con Chromium dos variantes sin bordes:
- **A (seleccionada):** en móvil título de ancho completo, arte horizontal y frase breve en dos columnas con separación de 14px; en escritorio galería con imagen primero y título/indicador después.
- **B (descartada):** en móvil títulos y descripciones laterales, arte de menor tamaño; en escritorio títulos antes de las imágenes. Menos longitud pero estrecha los ejemplos a 320px y permite títulos que ocupan tres líneas.

Los agentes independientes de UX y dirección de arte aprobaron A en 320, 390, 932 y 1280px: en 320 los títulos creativos quedan en una línea, en 390 se preserva el arte de 183px y los tres ejemplos se ven tras el acceso. B reduce el scroll, pero deja en 320 un arte de 128px y títulos más quebrados. La simulación de cliente no técnico prefirió B por rapidez de escaneo y entendió ambas, incluyendo que la flecha indica entrada al servicio, video a partir del material del cliente y el piloto como oferta a consultar. Se elige A por la prioridad explícita del propietario de liberar saturación sin volver a miniaturas estrechas. Las opiniones son simulaciones/visiones de agentes, no entrevistas humanas.

| Variante | Main 320 | Arte creativo 320 | Main 390 | Arte creativo 390 |
|---|---:|---:|---:|---:|
| A | 1735 px | 147 px | 1834 px | 183 px |
| B | 1545 px | 128 px | 1555 px | 159 px |

## Alcance y diseño final

- Fondo hueso continuo, sin marcos, fondos individuales ni radio de tarjeta. Separación vertical de 16 px y una línea neutra entre servicios en móvil; galería desktop de tres columnas con 22–30px de separación.
- Seis enlaces nativos SSR. El título, arte y frase forman un enlace único; la flecha decorativa indica entrada. Eliminada la repetición «Ver servicio». Enfoque visible de teclado y texto subrayado al hover, sin alterar el resultado.
- Dos accesos iniciales de igual jerarquía, simplificados a enlaces editoriales con separador inferior y altura mínima 48px; diagnóstico secundario.
- Imágenes auténticas ya verificadas en Plan 14, sin modificación: identidad RTJ, piezas RTJ/Grupo Gerencia y muestra editorial Miraflores (piloto, **no** edición contratada), más interfaz Vadillo sin retrato, demo WhatsApp propia y tienda Miraflores. WebP 1200/480, Lazy Loading, dimensiones explícitas y alt; se ajusta sizes móvil a 55vw. Leyendas visibles y claras.
- H1 descriptivo se conserva. Web anual personalizada, primer año y renovación; creatividad por proyecto, alcance y revisiones. Video piloto a partir de material del cliente. No se agregan precios ni promesas de resultados.
- Portada, nav compartido y corrección responsive 13.2.1, páginas de detalle, formularios, dominios y SEO técnico no se modifican. Ninguna dependencia nueva. No se ha publicado.

## Mediciones

Misma resolución y Chromium local release simulado; total documento incluye footer sin cambios. Plan 14 es comparación de la propuesta previa, 13.2.1 es la versión oficial de referencia.

| Ancho CSS | Total oficial 13.2.1 | Total Plan 14 | Total 14.1 | Cambio vs 14 | Main 14 → 14.1 |
|---:|---:|---:|---:|---:|---:|
| 320 | 2857 | 2497 | 2497 | 0.0% | 1735 → 1735 |
| 390 | 2720 | 2619 | 2593 | -1.0% | 1861 → 1834 |
| 430 | 2727 | 2672 | 2658 | -0.5% | 1914 → 1900 |
| 640 | 3440 | 3008 | 2905 | -3.4% | 1906 → 1803 |
| 768 | 2299 | 1909 | 1855 | -2.8% | 1199 → 1145 |
| 932 | 2366 | 1951 | 1888 | -3.2% | 1241 → 1178 |
| 1280 | 2412 | 2008 | 1920 | -4.4% | 1298 → 1210 |
| 1363 | 2412 | 2008 | 1919 | -4.4% | 1298 → 1209 |

La altura no crece en ningún tamaño probado. A 390, todo el grupo creativo entra después de un salto (última ficha termina en y≈809 de una vista de 844). A 320, el arte horizontal mide 147×92 y a 390 mide 183×114, frente al contenido efectivo del ejemplo vertical original (~74 y ~91px de ancho). La cabecera del hub 1363 se reduce a 329px, frente a 370 de Plan 14 y 576 de 13.2.1.

## Verificación técnica exacta

- Build, ESLint, TypeScript: exit 0; Vitest 77/77 en 9 archivos.
- Playwright: 8 resoluciones, 48 navegaciones a páginas individuales por teclado y 16 saltos de categoría con foco correcto; sin desplazamiento horizontal, errores JS ni desborde de título, texto, flecha, pie o imagen. Seis flechas y seis enlaces únicos; ninguna tarjeta tiene fondo o borde superior y no hay CTA duplicada.
- Clic real: acceso creativo en cinco resoluciones más 390 DPR2, ancla alrededor de y80 bajo el header, clic directamente en imagen lleva a /identidad-visual. Se verifica selección 480w incluso en DPR2.
- Sin JS: H1 único, los seis enlaces, grupos y condición piloto presentes. SSR oficial simulado: 23 HTTP200 (21 de sitemap + bio/privacidad), 10 JSON-LD, 4 rutas 404, /r 307 y alias 421/noindex. Canonical, metadatos, schema y rutas se mantienen.
- Contraste calculado sobre papel #F4F2ED: título y flecha #0E1420 16.47:1; cuerpo y leyendas #46505D 7.32:1; contorno de foco #9B650A 4.41:1. No equivale a una auditoría WCAG integral. Body 16px; títulos de servicio 19.2–23.2px; leyendas 12–12.8px.

Pruebas con server GET-only y bloqueo de otras solicitudes. Ningún contacto ni formulario enviado. No se verificó Safari/iPhone físico ni Core Web Vitals de campo o posicionamiento de búsqueda; no se puede inferir un resultado SEO a partir de estas pruebas.

## Reversibilidad y material

Se conservó el árbol 14 como parche y evidencia; el parche 14.1 se calcula directamente desde el commit oficial `680f654` e incluye los assets verificados de Plan 14 y esta refinación. La variante B fue un experimento visual local y su CSS temporal no está en el código candidato final. El repo no se subió, no se alteraron ramas públicas ni producción. Se adjuntan capturas comparativas 14→14.1, variantes A/B, JSON de geometría, resultados de QA y parche binario comprobado aplicable sobre la base oficial.

Pendiente: aprobación visual del propietario y acción de publicación separada.
