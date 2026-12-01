# JICAMAVI para Android

El APK se construye automáticamente en GitHub Actions usando Capacitor y Android SDK.

- Flujo: **Actions → Crear APK Android JICAMAVI**
- El archivo descargable se publica como artefacto **JICAMAVI-APK**.
- La compilación actual es un APK debug instalable para pruebas en dispositivos Android.
- Para Google Play se debe generar un Android App Bundle (AAB) firmado con una clave de publicación privada; esa clave nunca debe subirse al repositorio.

La aplicación web se empaqueta localmente dentro del APK. El servidor de comunicaciones y Supabase siguen siendo servicios HTTPS externos.

Permisos Android declarados: cámara, micrófono y audio. Las llamadas reales deben probarse en dos dispositivos Android distintos. Las notificaciones push web no se consideran validadas dentro del WebView nativo; para producción se debe integrar Firebase Cloud Messaging mediante el plugin nativo de Capacitor.
