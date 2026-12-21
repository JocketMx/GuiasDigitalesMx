# Página de bienvenida

El original se conserva en `public/bienvenida/index.html`, con sus estilos, imágenes y enlaces incluidos. Para actualizarlo, sustituir ese archivo.

`next build` (o `npm run build`) copia la página a `out/bienvenida/index.html`. Al servir la carpeta `out` con un servidor estático que admita índices de directorio, `/bienvenida` redirige a `/bienvenida/` y muestra este HTML, sin agregar el diseño ni los componentes del sitio principal. No se genera un archivo sin extensión que el servidor pueda enviar como descarga.

## Publicar en S3 y CloudFront

Con una sesión de AWS activa y los identificadores del alojamiento de `guiasdigitales.mx`:

```sh
npm run deploy:bienvenida -- NOMBRE_BUCKET ID_DISTRIBUCION_CLOUDFRONT
```

El comando publica únicamente esta página en las claves `bienvenida`, `bienvenida.html` y `bienvenida/index.html`, con el tipo `text/html; charset=utf-8`, e invalida sus rutas en CloudFront. No requiere compilar ni subir el resto del sitio.

Las tres claves permiten servirla directamente o con las reescrituras habituales a `.html` o `/index.html`. Si CloudFront reescribe todas las rutas a la portada, habrá que exceptuar `/bienvenida` en esa regla. Comprobar la URL final después de que termine la invalidación:

https://guiasdigitales.mx/bienvenida

Si se sube toda la carpeta `out` con otro procedimiento, ejecutar después este comando para publicar también la clave exacta `/bienvenida` con el tipo HTML e invalidar la caché. El tipo de contenido y las reglas de CloudFront deben permitir mostrar el HTML; las cabeceras de Next no se aplican al alojamiento estático.
