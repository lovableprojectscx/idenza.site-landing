# Idenza · Plan 11.1
30 de diciembre de 2026 · Candidata local para revisión visual

## Una web se entiende mejor al verla
La portada muestra una tienda real de Idenza junto al titular «Diseñamos webs para tu negocio». El visitante puede pedir orientación gratuita, abrir el caso de Miraflores o ver los demás proyectos. El ejemplo de WhatsApp sigue disponible en el catálogo.

### De la captura a la propuesta
El compresor de la captura de Jack parecía anunciar mantenimiento. El Plan 11 aclaró quién envía el mensaje, pero sus instrucciones ocupaban el espacio donde una dueña de tienda esperaba ver una web terminada. La versión 11.1 sustituye la explicación por el trabajo real.

### Qué se mantiene
La cotización anual es personalizada. Una web de servicios recoge datos para preparar una cotización. El catálogo permite elegir productos y decidir si enviar el resumen. La tienda requiere evaluar cómo integrar el cobro. Mostrar Miraflores no certifica su pasarela ni acredita ventas.

## Diseño dirigido por agentes
### Dirección de arte y experiencia de uso
Propuso una composición de dos columnas, con un ejemplo visible en la primera pantalla. La candidata usa fondo crema, texto tinta, énfasis ámbar y una sola pieza principal que reúne escritorio y móvil. El teléfono es una presentación del proyecto. No se atribuye al cliente una interfaz inventada.

### Estrategia comercial
Recomendó mostrar dos webs reales en lugar del panel. Para evitar saturación se priorizó Miraflores arriba y se mantuvo a Fabio Vadillo como primer ejemplo de servicios debajo. La propuesta explica la utilidad del diagnóstico en una línea.

### Comerciante simulada
Quería ver su futura tienda y distinguir catálogo de compra en línea. Las tres soluciones se comparan juntas. La muestra del catálogo se identifica como demo de Idenza y no forma parte de Miraflores.

### Arquitectura
Detectó dos riesgos. El nombre accesible del enlace ahora incluye «Ver caso». El navegador recibe un ancho ajustado al espacio de la imagen. A 430 px con densidad doble eligió la versión de 640 px. Se quitó el vídeo genérico del inicio porque competía con el caso. Florerías conserva el suyo por intención.

## Comparación ciega
Dos rondas de tres revisores simulados distintos, sin historial. Cada uno vio seis capturas de primer impacto, escritorio y móvil por opción. Se sorteó el orden inicial y se rotó para equilibrar posiciones. No hubo entrevistas humanas ni una medición cronometrada de cinco segundos.

### Primera ronda
Ferretería eligió C, empresaria de servicios B y especialista UX/UI A. Los tres eligieron 11.1. Las dudas sobre el diagnóstico motivaron añadir «Te orientamos sobre qué web elegir». Se preservó la explicación del envío voluntario en la tarjeta de catálogo.

### Ronda final con nuevos perfiles
Comerciante — B. Reconoció la venta de webs a partir de la florería. Preguntaría si puede mantener sus productos por sí misma.

Especialista UX/UI — A. Destacó la legibilidad, el ejemplo real y la acción principal. Señaló que el botón no dice explícitamente que abre un formulario.

Profesor — C. Pudo imaginar cómo presentar sus cursos, aunque la demostración de academia del Plan 11 le resultaba pertinente. Preguntaría si puede editar horarios e inscripciones.

### Interpretación
Los tres eligieron la candidata final. El Plan 11 explica mejor el detalle de WhatsApp. La versión nueva prioriza el resultado visible y enlaza a la demostración específica. La autogestión de contenidos debe acordarse en cada proyecto.

## SDD · Alcance técnico
Base pública de referencia 94bfeaa0858d4ea2f246f61a2935d3d7e4499891. Rama local fix/plan-11-1. El parche es acumulado desde esa base. El Plan 11 queda en su propia rama con su archivo original intacto. No superponer parches.

### Componentes
src/routes/index.tsx presenta el trabajo real con un enlace interno a /proyectos/miraflores. Nav.tsx utiliza texto oscuro sobre la portada clara. AnnualPlans.tsx coloca la orientación después de comparar las tres opciones y conserva los diez destinos comerciales del sitio. El cambio de Reveal y la orientación por teléfono proceden del Plan 11.

### Procedencia visual
La captura real de la colección procede de flores-full1280.png del archivo autorizado del Plan 9. Recorte de 2448 × 1080 en x20, y390. Se excluyeron precios, contactos y mensajes de entrega. Los WebP de 640 y 1200 px pesan 26.966 y 69.062 bytes. El mockup móvil existente miraflores.webp pesa 15.408 bytes y se encuadra mediante CSS. El ZIP documenta los hashes.

### Integridad
El formulario, los servicios de entrega, la privacidad, los controles de publicación, las rutas y los metadatos conservan su lógica. El cambio de estructura se comprueba con build local y navegador restringido a loopback. No hubo cambios en el alojamiento ni publicación. Para revertir, usar git apply -R en la copia local que recibió el parche y verificar el árbol base.

## Medidas y control de calidad
En orden de lectura, versión oficial de referencia, Plan 11 y Plan 11.1. Píxeles CSS medidos en Chromium. Las dos referencias se conservaron de la revisión del 29 de diciembre. Se usó el mismo criterio para los tres cortes.

### Escritorio · 1363 × 936
Altura total 7548 → 4926 → 4816. Inicio de soluciones 4692 → 678 → 631. Proyectos 2242 → 1559 → 1448. El caso destacado comienza a 120 px. Los tres nombres de solución ya aparecen en la primera pantalla.

### Móvil · 390 × 844
Altura total 10907 → 8331 → 8014. Inicio de soluciones 6810 → 995 → 678. Proyectos 2844 → 2542 → 2225. El caso destacado comienza a 402 px y la acción principal a 307 px. A 320 × 640 el caso empieza a 393 px y las soluciones a 627 px.

### Pruebas locales
Vitest 65 de 65, ESLint sin avisos, TypeScript y build Nitro correctos. Playwright comprobó ocho anchos de 320 a 1363, teclado, navegación al caso, diagnóstico y ausencia de desbordamiento. Se verificaron diez mensajes comerciales en siete anchos, cinco fichas, sitemap de 15 entradas, canonical, datos estructurados y errores 404. Sin envíos ni clics externos.

### Límites
Los dos recursos visuales suman 42.374 bytes en móvil con densidad doble y 84.470 bytes con la variante grande. Son tamaños de archivo, no transferencia total. No se midieron resultados comerciales, CWV de campo ni Safari físico. La aprobación de Jack queda pendiente.
