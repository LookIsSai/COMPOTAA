Una vana pa compota

## Avisos de intentos de acceso

La función `api/attempt.js` envía un correo con el resultado y la hora del intento. El navegador solo envía si el acceso fue correcto; nunca envía la contraseña.

Para probar los avisos:

1. Crea una clave API de envío en Resend. Para las primeras pruebas puedes usar `onboarding@resend.dev` como remitente; Resend restringe los destinatarios permitidos mientras no verifiques un dominio.
2. En Vercel, abre **Project Settings → Environment Variables** y agrega:
   - `RESEND_API_KEY`: clave API de Resend.
   - `ATTEMPT_EMAIL_FROM`: `onboarding@resend.dev`.
   - `ATTEMPT_EMAIL_TO`: correo que recibirá los avisos.
3. Vuelve a desplegar el proyecto en Vercel.

Para producción, verifica un dominio propio en Resend y cambia `ATTEMPT_EMAIL_FROM` por una dirección de ese dominio. No compartas ni guardes la clave API en el código fuente.
