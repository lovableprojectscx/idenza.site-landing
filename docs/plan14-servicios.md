# Plan 14 | Catálogo visual de servicios

Estado histórico: candidato local no publicado, reemplazado por Plan 14.1 (ver plan14-1-servicios-editorial.md). Sin cambios de producción.
Base: `680f654f8a70b2642c9cbe2a163588467e83c190` (Plan 13.2.1).

## 1. Problema

Un visitante que llegaba a `/servicios` veía una presentación larga y genérica. Primero aparecía el grupo web; la oferta de marca y contenido quedaba más abajo. Los recortes usados como tarjetas creativas podían ser difíciles de interpretar en pantallas pequeñas (por ejemplo, una lámina vertical de identidad o un flyer de maquinaria).

La revisión UX/UI independiente y una simulación de propietario de negocio no técnico identificaron la jerarquía y la comprensión inicial como prioridades. La simulación no constituye una prueba con un participante humano.

## 2. Alcance de la solución

- Encabezado de contenido directo: «Servicios de diseño web, marca y contenido».
- Dos accesos nativos en la primera vista, con igual jerarquía: Páginas web y Logos, flyers y videos; el diagnóstico es una alternativa secundaria.
- Seis enlaces de servicio, visibles sin carrusel ni paneles ocultos. En móvil, tarjetas editoriales con título completo encima del arte y descripción/acción al lado; desde 768 CSS px, tres tarjetas por grupo.
- Imágenes horizontales sin recortar, con dimensiones explícitas, WebP, textos alternativos y leyendas que distinguen material real y muestras editoriales propias.
- El cuerpo de las tarjetas conserva legibilidad de 16 CSS px; toda la tarjeta funciona como enlace y los accesos iniciales tienen al menos 44×44 CSS px.
- La propuesta web es anual personalizada y diferencia primer año de renovación. Los servicios creativos se cotizan por proyecto; el video permanece como piloto, a partir del material del cliente.

Fuera de alcance: portada, encabezado compartido, páginas de detalle, lógica de diagnóstico, formularios, correo, WhatsApp, datos comerciales, precios públicos, alojamiento y despliegue. La prueba operó exclusivamente con GET sobre una compilación local de producción simulada. No se enviaron formularios ni se contactaron clientes.

## 3. Implementación

`src/components/ServicePages.tsx`: el hub utiliza contenido de tarjeta y medios específicos; los enlaces siguen saliendo de `serviceInfo` y las páginas individuales conservan su contenido y casos.

`src/components/service-pages.css`: estilos encapsulados por `.s14-hub`; conserva la corrección de navegación responsive de Plan 13.2.1.

`src/assets/plan14/`: recursos WebP de la propuesta.

`tests/plan14.py`: prueba Playwright reproducible del catálogo, en ocho resoluciones, desplazamiento a las categorías, navegación por teclado a los seis servicios y comprobación con JavaScript desactivado.

No se agregaron dependencias, rutas, cambios de canonical, sitemap o schema. Los textos clave y los enlaces están en el HTML renderizado del servidor.

## 4. Evidencia y validación

Pruebas locales (Chromium, compilación de producción simulada, servidor GET-only):
- Vitest: 77/77 pruebas, 9 archivos; ESLint, TypeScript y build: exit 0.
- Playwright: 8 tamaños de pantalla (320, 390, 430, 640, 768, 932, 1280, 1363 CSS px), 48 navegaciones a servicios por teclado, 16 saltos a categorías con foco correcto y posición bajo encabezado, 48 imágenes cargadas y verificación geométrica de cada título, párrafo, imagen, leyenda y CTA. Sin scroll horizontal ni errores de página.
- Accesos de categorías presentes en la primera vista y de altura mínima 56 CSS px. Las tres tarjetas creativas son visibles al usar su acceso a 320×844 y 390×844. Se repitió el clic real en cinco tamaños y 390 DPR 2; el objetivo quedó en y≈80px y no se mostró outline de teclado en clic.
- HTML con JavaScript desactivado: H1 único, enlaces de los seis servicios, categorías, evidencia y condición piloto presentes.
- SSR: 23 rutas HTTP 200 (21 de sitemap + bio y privacidad), 10 JSON-LD válidos, 4 rutas 404 esperadas, /r 307 y alias no canónico 421/noindex.
- Contraste calculado de texto #46505D sobre #FFFDFA 8.06:1 y sobre #F4F2ED 7.32:1; título #0E1420 sobre tarjeta 18.15:1; contorno de foco #9B650A sobre papel 4.41:1. No equivale a auditoría integral WCAG.
- Simulación independiente de cliente sobre capturas exactas: comprende categorías, identifica los servicios y su procedencia (PASS, no entrevista humana). El símbolo de play en la muestra editorial podría sugerir una reproducción, pero el CTA «Ver servicio» y la leyenda aclaran navegación. La pieza no reproduce video en el hub.

### Comparativa real de longitud

Altura del documento CSS, incluyendo footer sin cambios. Misma resolución y mismo Chromium, capturas locales de ambas revisiones. No implica efecto en rankings.

| Ancho | Antes (px) | Candidato (px) | Variación | Inicio marca antes→después |
|---:|---:|---:|---:|---:|

| 320 | 2857 | 2497 | -12.6% | 1262 → 1049 |
| 390 | 2720 | 2619 | -3.7% | 1214 → 1094 |
| 430 | 2727 | 2672 | -2.0% | 1221 → 1136 |
| 640 | 3440 | 3008 | -12.6% | 1412 → 1129 |
| 768 | 2299 | 1909 | -17.0% | 1051 → 778 |
| 932 | 2366 | 1951 | -17.5% | 1098 → 807 |
| 1280 | 2412 | 2008 | -16.7% | 1100 → 834 |
| 1363 | 2412 | 2008 | -16.7% | 1100 → 834 |


A 390px, la lámina vertical anterior tenía un área efectiva aproximada de 91px de ancho (contain en un recuadro de 133×111); la nueva composición horizontal ocupa 194×121, sin recorte. En 1280px el recuadro es 354×221 y la nueva pieza conserva su relación completa. La altura del hero a 1363px disminuye 576→370px.

### Recursos auténticos y rendimiento

Dirección artística de Idenza: tinta, hueso y ámbar, composición editorial. El especialista utilizó fotografías existentes y la herramienta de flyers por capas.

- Identidad: logotipo/isotipo y paleta del trabajo RTJ + foto original de maquinaria. Leyenda «Identidad y foto real · RTJ».
- Gráfico: composición de piezas reales RTJ y Grupo Gerencia. Leyenda «Piezas reales · RTJ y Grupo Gerencia».
- Video: composición demostrativa de una secuencia y formato vertical con fotos reales de flores de Miraflores ya existentes; no es captura de software, reel terminado, proyecto de edición contratado ni promesa de resultados. Leyenda «Muestra editorial · Miraflores · Piloto». La muestra original y evidencia RTJ existente permanecen en la página individual.
- Páginas web: interfaz sin retrato de Vadillo, demo IDENZA de catálogo WhatsApp y captura de productos Miraflores; todas preexistentes en el repositorio.

Las tres artes tienen original 1200×750 y variante 480×300 (WebP, redimensionamiento sin cambio de composición), con srcset/sizes y loading lazy. La prueba de Chromium seleccionó las tres variantes 480w a 390px DPR1/DPR2. No se promete un resultado de Core Web Vitals de campo.

| Archivo WebP | Bytes | SHA-256 |
|---|---:|---|
| `idenza-grafico-real-v2-480.webp` | 29412 | `17a0f76f08bbd59321246003f7bf3107ed304c9113d9063a3ec83fd30ed810ce` |
| `idenza-grafico-real-v2.webp` | 112382 | `ff669d23cfa057f244a433cd6b8b2624fe07d0a86d7388251d42d06d5c644ff7` |
| `idenza-identidad-real-v2-480.webp` | 19934 | `92f7f25289dad1ba5281d54f7db588e5ef40da8470fb0c50a9fcd39831ac34d4` |
| `idenza-identidad-real-v2.webp` | 65840 | `d7e5249294eed223d39212abe8122bffe9a8d2a66d764c1e9ccdaba5febb1e6c` |
| `idenza-video-real-v3-480.webp` | 19784 | `524becec1e110807a72203cd1b9893d488785c81d7b5e99f7c01abcfed6ee271` |
| `idenza-video-real-v3.webp` | 73306 | `1a16c7bdfbac77611deee5c483b74fbbae83a236a8affa26f3f58074c8e66799` |


Pendiente de aprobación visual del propietario y revisión profesional final; verificación física Safari/iPhone y mediciones de campo no realizadas. No se publicó, no se cambió el dominio ni se enviaron formularios. Para revertir la propuesta local, aplicar el parche inverso sobre el candidato o descartar la rama local; la rama remota de producción permanece en la base hasta publicación autorizada.
