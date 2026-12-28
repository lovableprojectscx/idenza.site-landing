# Entrega de solicitudes y privacidad

## Decisiones de implementación

- Contacto y diagnóstico usan el servidor de correo existente. El popup usa Web3Forms si el proceso dispone de WEB3FORMS_ACCESS_KEY. VITE_WEB3FORMS_ACCESS_KEY queda como alias heredado solo si falta la primera variable. No se debe usar el prefijo VITE para secretos nuevos. Este cambio no verifica qué variables están activas en producción.
- Sin clave de Web3Forms, el popup intenta SMTP. Solo un rechazo explícito de Web3Forms con estado HTTP permitido habilita ese segundo canal. Los errores de red, respuestas contradictorias o ilegibles y tiempos de espera dejan la confirmación pendiente.
- El servidor devuelve accepted cuando el proveedor acepta, sin garantizar lectura ni entrega en bandeja. Un rechazo o la ausencia de un canal disponible devuelve rejected y bloquea el reintento durante 15 segundos. cooldown comunica la pausa restante. Ningún temporizador reenvía solicitudes.
- unknown bloquea el envío en el formulario montado. El enlace manual pregunta si la solicitud llegó. Recargar o abandonar la ruta reinicia el estado de interfaz.
- El proceso agrupa solicitudes idénticas en curso y reutiliza el resultado durante dos minutos tras aceptación o 24 horas tras incertidumbre. Una vez vencido ese plazo, una nueva solicitud manual puede iniciar otra entrega. Las huellas usan HMAC con clave efímera. Se limita cada teléfono normalizado a tres intentos nuevos en un minuto, sin confiar en cabeceras de red. El número no está verificado. Cambiarlo permite eludir el límite y compartirlo puede generar una pausa.
- Cada mapa local conserva hasta 2048 entradas. La expiración se comprueba al consultar. No hay garantía de borrado físico inmediato ni de continuidad al expulsar entradas, reiniciar el proceso o cambiar de instancia. Esta defensa parcial no asegura idempotencia distribuida. Para ampliarla, Jack debe autorizar un registro compartido con claves opacas, reserva atómica, vencimiento y conciliación de resultados ambiguos con el proveedor.
- El evento de bio se llama bio_form_intent. Representa intención de abrir el chat. No equivale a aceptación ni a entrega. Revisar informes que usen el nombre anterior antes de publicar.

## Propuesta para revisión de Jack

Revisar las secciones 3 y 4 de la política, especialmente las expresiones «sin intermediarios» y «entre tú y la consultoría». Texto propuesto para validar antes de publicar:

> Usamos los datos que escribes para atender tu consulta o preparar tu diagnóstico. Según el formulario y la configuración, pueden intervenir servicios técnicos de correo o de procesamiento de formularios. Si falta confirmación en contacto, diagnóstico o la ventana de solicitud, puedes consultar por WhatsApp sin incluir automáticamente los datos del formulario. En la página de enlaces, el mensaje de WhatsApp se prepara con el negocio y el número que escribiste. Tú decides si lo envías.

Confirmar con Jack los proveedores realmente activos, los datos que procesan y los plazos aplicables. Esta propuesta no modifica el texto público ni acredita cumplimiento legal.
