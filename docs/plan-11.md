# Idenza · Una portada que explica el servicio
Plan 11  /  29 de diciembre de 2026  /  Revisión local

## 01   Qué ofrece Idenza
Idenza diseña páginas web para negocios peruanos. Una web de servicios recoge consultas para cotizar. Un catálogo permite elegir productos y preparar un mensaje para WhatsApp. En una tienda online se evalúa cómo integrar el cobro. Los tres alcances se cotizan por año y a medida.

### El problema de la captura
El panel enviado por Jack empezaba con «Solicitud de cotización» y terminaba en «Compresor» y «En planta». El ejemplo explicaba lo que necesitaba un taller, pero dejaba al visitante la tarea de deducir qué había construido Idenza.

### La respuesta
Ahora una persona puede elegir entre florería y academia. Ve qué pide un cliente, lee el mensaje que prepara la web y entiende que solo llega al negocio si el cliente decide enviarlo. La demostración no transmite nada. El negocio todavía debe confirmar disponibilidad, condiciones y pago.

### Decisión que se pide
Revisar la candidata local, especialmente el inicio en móvil. La web pública sigue en 94bfeaa. Esta entrega no autoriza su sustitución.

## 02   Cuatro auditorías, cuatro decisiones
Síntesis de las conclusiones independientes recibidas. Los revisores iniciales vieron la URL sin una solución propuesta. La captura aportada por Jack se analizó por separado. No hay datos de entrevistas humanas ni mediciones cronometradas de comprensión.

### Personas simuladas   /   ¿Qué venden?
«Demanda real antes que diseño» no identificaba el producto. El compresor desviaba la atención. El nuevo título dice «Páginas web a medida para tu negocio». El primer párrafo nombra los tres tipos y el ejemplo muestra una consulta cotidiana.

### Experiencia de uso   /   ¿Qué hago ahora?
Tres acciones compartían protagonismo. El botón principal abre el formulario de diagnóstico gratuito. «Ver proyectos» mantiene una vía directa para quien busca evidencia. La oferta queda inmediatamente después del ejemplo y el acceso a planes sigue disponible en la navegación y el pie.

### Diseño visual   /   ¿Por qué desaparece el contenido?
La cabecera y sus enlaces cambiaban de color a destiempo. Ahora el contraste cambia de una vez. Las secciones conservan la opacidad completa durante el desplazamiento. El movimiento reducido sigue disponible. Se retiraron el gráfico de pedidos y los contadores de la portada.

### Comercial   /   ¿Qué recibo?
El diagnóstico orienta sobre el tipo de web. El diálogo breve pide un teléfono para conversar por WhatsApp. Se retiró la promesa de un informe por ciudad en ese diálogo. La cotización conserva el alcance, el precio del primer año y las condiciones de renovación por definir en cada propuesta.

## 03   Lectura independiente de la portada
Dos agentes de diseño y comercial propusieron el ejemplo cotidiano y la explicación del diagnóstico. Después, tres agentes distintos recibieron solo seis imágenes por serie, con orden aleatorio y sin nombres de versión. Vieron portada móvil, escritorio y detalle. Estos resultados son cualitativos y simulados.

### Serie uno   /   Comerciante
A era la publicada y B la candidata. Eligió B porque pudo imaginar la consulta del ramo y por qué pedir orientación. Preguntaría por el coste anual y por la posibilidad de actualizar productos.

### Serie dos   /   Revisión de experiencia y diseño
A era la candidata y B la publicada. Eligió A por el titular concreto y la prioridad del diagnóstico. Observó que la decisión de enviar queda debajo del primer pantallazo móvil. El rótulo «Demostración · Sin envíos» permanece visible al principio del ejemplo.

### Serie tres   /   Dirección de una academia
A era la publicada y B la candidata. Eligió B porque reconoció el caso de alumnos que preguntan por clases. Preguntaría cómo actualizar horarios. No se promete una función de edición sin acordar el alcance.

### Próxima validación
Mostrar la portada cinco segundos a personas reales, retirarla y pedirles que expliquen qué vende Idenza, quién envía el mensaje y qué pasa al pedir un diagnóstico. Registrar sus palabras antes de explicar la respuesta. La preferencia simulada no predice ventas.

## 04   Cuánto hay que desplazarse
Alturas en píxeles CSS desde el inicio de la página. Izquierda, versión 94bfeaa. Derecha, Plan 11. Las medidas corresponden a Chromium local con las mismas dimensiones, fuentes listas y sin abrir el vídeo.

### Escritorio   /   1363 × 936
Soluciones 4692 → 678. Proyectos 2242 → 1559. Primera imagen real entre ambas secciones 2549 → 1101. Altura total 7548 → 4926. Se recortan 2622 px, un 34,7 %. El diagnóstico empieza a 481 px.

### Móvil   /   390 × 844
Soluciones 6810 → 995. Proyectos 2844 → 2542. Primera imagen real 3120 → 1414. Altura total 10907 → 8331. Se recortan 2576 px, un 23,6 %. El diagnóstico empieza a 360 px.

### Móvil estrecho   /   320 × 640
Soluciones 7147 → 1050. Proyectos 3067 → 2660. Primera imagen real 3382 → 1486. Altura total 11493 → 8602. La muestra de Fabio ya se ve en la tercera pantalla. La sección completa de proyectos comienza en la quinta. A 390 comienza en la cuarta. «Ver proyectos» permite saltar directamente al índice.

### Cómo interpretar el objetivo
La oferta y la primera evidencia real aparecen antes de la cuarta pantalla. Las auditorías iniciales contaban 2,55 pantallas hasta proyectos en escritorio. En la réplica se midieron 2,40 hasta el borde de la sección. Para comparar se usó el mismo selector en ambos builds. Menos scroll no demuestra una mejora de velocidad ni de conversión.

## 05   SDD   /   Diseño y verificación
Base 94bfeaa0858d4ea2f246f61a2935d3d7e4499891. Rama local fix/plan-11. El parche es reversible y se aplica una sola vez sobre esa base. No contiene configuración, credenciales, dependencias nuevas ni imágenes de clientes añadidas.

### Componentes y límites
src/routes/index.tsx reorganiza portada, planes, proyectos, método, contacto breve, fundador y cierre. El ejemplo usa dos botones con aria-pressed y un mensaje aria-live. El estado queda en la página. No usa almacenamiento ni llamadas de red. AnnualPlans y Portfolio conservan sus fuentes de datos.

### Elementos compartidos
Nav.tsx cambia las superficies sin transición de color. Reveal.tsx conserva el contenido visible y desplaza solo 5 px. LeadCapturePopup.tsx ajusta el texto del acceso, la explicación y el tema del enlace manual. No se alteran el consentimiento, los proveedores, el tratamiento de errores, las rutas, el guard de publicación ni los metadatos.

### Prueba reproducible
Usar la base y la candidata en directorios separados. El ZIP incluye el adaptador local con sockets salientes denegados, proveedores ficticios e instrucciones. Abrir / por loopback. Comparar las posiciones de #planes y #proyectos y la altura del documento. Alternar los ejemplos con Enter, abrir el diagnóstico y comprobar el menú, el diálogo, el foco y el vídeo por intención.

### Criterio de salida
Revisión visual de Jack y autorización separada antes de publicar. Revertir localmente con git apply -R sobre el parche aplicado y comprobar git diff. No cambiar producción para esta revisión.

## 06   Informe general por semana ISO
Fechas en Lima. Se incluyen solo los días del proyecto indicados. Las cifras son resultados de cada corte y no se suman entre versiones.

### Semana 52   /   26 y 27 de diciembre
El 26 se trabajó en privacidad de eventos, estados de entrega y prevención de duplicados por instancia. Se hizo voluntario el diálogo de contacto y se mejoraron menú, foco, formularios y vídeo. El informe de Plan 2 registra 38 pruebas.

El 27 se consolidaron canonical, sitemap, errores 404 y datos estructurados. Se aplazó la descarga del vídeo hasta que alguien lo reprodujera. La oferta pasó a tres alcances anuales sin precios públicos. Plan 6 redujo 282 errores de lint, seis avisos y diez errores de tipos a cero. Plan 7 documentó cinco proyectos autorizados y 52 pruebas.

### Semana 53   /   28 y 29 de diciembre
El 28 se compactaron las tarjetas de soluciones con capturas reales. El bloque móvil pasó de 1808 a 1547 px a 390 de ancho. Las fichas sumaron contexto, material de marca y enlaces verificados. El corte 9.1 registró 54 pruebas.

El 29 se separaron vista previa y publicación, se verificaron guardas y se promovió la versión 10.1 con 65 pruebas locales previas. La comprobación pública registró 15 páginas canónicas, cinco fichas y diez enlaces de cotización. El tracker se retiró por decisión del propietario. Plan 11 continúa local.

### Fuentes y límites
Informes conservados de Plan 1 v2, 2, 3B v2, 4, 5C, 6, 7, 8.2, 9.1, SDD 10.1 y Fase D. Siguen pendientes recepción SMTP confirmada, Safari físico, métricas de campo y entrevistas humanas. Revisar la elegibilidad del alojamiento comercial antes de un nuevo despliegue.

## 07   Matriz de pruebas y entrega
Candidata local sobre la versión publicada. No se ha enviado tráfico a proveedores ni se ha modificado el entorno de producción. No se midieron conversiones ni tiempos de carga de usuarios reales.

### Calidad de código
npm run lint -- --max-warnings 0, tsc --noEmit y npm run build finalizaron correctamente. npm test pasó 65 de 65 pruebas en ocho archivos. Se mantuvieron las dependencias de 10.1 y su política de entrega.

### Navegación y accesibilidad
Playwright con Chromium recorrió inicio en 320, 360, 390, 430, 768, 1024, 1280 y 1363 px. No hubo desbordamiento horizontal. Los dos ejemplos cambiaron con Enter. El acceso principal abrió el formulario de diagnóstico. Se probaron foco, Escape, menú, diálogo voluntario y vídeo en las rutas afectadas. La opacidad mínima observada en los div de proyectos fue 1 al medir 65 ms después del salto en cuatro anchos. Es un muestreo, no una certificación.

### Regresión de contenido
Se comprobaron 31 rutas con y sin parámetros, dos redirecciones, comparación SSR con DOM, sitemap de 15 URL y navegación interna. Los diez enlaces comerciales se comprobaron en siete anchos sin abrir WhatsApp. Se actualizaron los selectores que dependían del texto anterior y se probó el enlace de planes del pie.

### Solicitudes simuladas
En cuatro anchos se probaron las tres entradas de contacto y dos secuencias por entrada. Una simuló rechazo, pausa y aceptación. La otra simuló respuesta incierta o desconexión. Las 24 secuencias pasaron en el build estable. Una ejecución previa coincidió con una recompilación y se descartó. No se verificó entrega de correo.

### Evidencia
El ZIP contiene capturas completas por sección, mediciones JSON, registros y adaptador local. El vídeo móvil es una grabación de Chromium sin audio. La captura de referencia de Jack se conserva fuera del repositorio.
