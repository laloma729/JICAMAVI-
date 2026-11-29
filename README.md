# FamiVoz

Aplicación familiar instalable (PWA) para Android y otros móviles: mensajes, fotos, notas de voz, llamadas de audio y videollamadas por Wi-Fi o datos.

## Arquitectura

- **Web:** GitHub Pages, repositorio `laloma729/famivoz`.
- **Señalización de llamadas y mensajes:** PeerJS en el servidor propio de `laloma729/famivoz-server`.
- **Fotos y notas de voz:** Supabase Storage, bucket `voice-notes`.
- **Notificaciones push:** Service Worker + servidor FamiVoz + claves VAPID.
- Los mensajes de texto y la lista de contactos se guardan localmente en cada dispositivo. Las fotos y audios se guardan en Storage.

## Configuración pendiente tras desplegar Render

Edita `config.js` y sustituye:

- `serverUrl`: URL HTTPS que Render asigne a `famivoz-server`.
- `vapidPublicKey`: clave pública VAPID generada para el servidor.

La clave privada VAPID y la clave secreta de Supabase van únicamente en las variables de entorno de Render. Nunca deben ponerse en `config.js` ni en `index.html`.

## Publicar la web

1. En GitHub abre **Settings → Pages**.
2. En **Build and deployment**, elige **GitHub Actions** como Source.
3. Guarda. Los siguientes cambios en `main` se publican automáticamente mediante `.github/workflows/pages.yml`.

La URL prevista es `https://laloma729.github.io/famivoz/`.

## Desplegar el servidor

En Render crea un servicio desde el Blueprint `render.yaml` del repositorio `laloma729/famivoz-server`. Añade los valores secretos que solicite Render:

- `SUPABASE_SECRET_KEY`
- `VAPID_PUBLIC_KEY`
- `VAPID_PRIVATE_KEY`
- `VAPID_SUBJECT`

El servidor necesita también `CORS_ORIGIN=https://laloma729.github.io` y `SUPABASE_URL=https://dhuitxkevbcaatyhfhkh.supabase.co`.

## Notificaciones y llamadas

Las notificaciones push requieren que el usuario permita las notificaciones y que el servidor esté desplegado con las claves VAPID. Las llamadas requieren que los dos dispositivos tengan conexión a Internet y permisos de micrófono/cámara. Algunas redes restrictivas pueden necesitar un servicio TURN fiable.

## Privacidad de archivos

El bucket `voice-notes` existente está configurado como público y permite subidas anónimas. Por tanto, los enlaces directos a fotos y audios pueden abrirse si alguien obtiene el enlace. No subas contenido especialmente sensible hasta endurecer las políticas de Storage.

## Instalación en Android

Abre la web en Chrome, menú ⋮ → **Instalar aplicación** o **Añadir a pantalla de inicio**. Permite notificaciones y micrófono/cámara cuando Android lo solicite.
