# JICAMAVI — La Familia Siempre Cerca ❤️

Aplicación familiar instalable como PWA. Esta rama principal contiene la interfaz renovada que sustituye a la pantalla anterior de FamiVoz.

## Incluye
- Interfaz nueva JICAMAVI, adaptada a móviles y en español.
- Familia, amigos, chats, grupos, historial de llamadas y videollamadas.
- Mensajes directos PeerJS, fotos y notas de voz con Supabase Storage.
- Código personal de seis caracteres y pantalla para compartir invitaciones.
- Código QR dinámico que contiene el enlace de invitación y el código personal.
- Manifiesto PWA, icono oficial con teléfono y corazón y Service Worker actualizado.
- Publicación automática mediante GitHub Actions y GitHub Pages.

## Publicación web
El workflow `.github/workflows/pages.yml` publica los cambios de `main` en GitHub Pages. La URL prevista es:

https://laloma729.github.io/famivoz/

En GitHub, comprueba **Settings → Pages → Build and deployment → GitHub Actions**.

## Configuración pendiente del servidor
En `config.js` se conserva la clave pública VAPID existente, pero la URL de Render sigue marcada como pendiente porque no se ha confirmado una URL HTTPS real. Hasta completar `serverUrl`, la app no utilizará el servidor PeerJS/Push propio y no se deben dar por verificadas las llamadas ni las notificaciones Push en producción.

La clave privada VAPID y la clave secreta de Supabase solo deben guardarse como variables de entorno en Render. Nunca se deben incluir en este repositorio frontend.

Servidor independiente: https://github.com/laloma729/famivoz-server

## Datos y limitaciones conocidas
- Los mensajes, contactos e historial se conservan localmente en cada dispositivo; no existe sincronización histórica central entre teléfonos.
- Fotos y notas de voz usan Supabase Storage. Antes de guardar contenido privado, hay que corregir y verificar las políticas de acceso del proyecto Supabase.
- WebRTC/PeerJS debe probarse con dos móviles y redes distintas. Los permisos de cámara y micrófono requieren HTTPS.
- La PWA no es todavía un paquete Android AAB firmado para Google Play.

## Prueba local
Con Python instalado, desde la carpeta del proyecto:

```bash
python -m http.server 8080
```

Abre http://localhost:8080. No abras el HTML directamente con `file://`.
