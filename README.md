# Nexo — web de agencia

Sitio estático en español, adaptable a móvil, sin dependencias de compilación.

## Ejecutar localmente

Desde `/workspace/MS`:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrir `index.html` directamente también permite consultar la página.

## Contenido pendiente

Los tres paquetes son una propuesta editorial: confirmar nombres, alcance y precios antes de publicar. Incorporar las marcas reales y sus logotipos autorizados, sustituir los medios de referencia por fotos y videos propios y completar el canal de contacto. No se han atribuido clientes ni resultados a la agencia.

La imagen de referencia generada con IA se incluye localmente en `assets/estudio-nexo.png`; el video de muestra CC0 procede de MDN. Las tipografías se cargan desde Google Fonts, con fuentes alternativas locales. Estos recursos requieren conexión. No hay formulario, seguimiento, pagos ni backend.

## Personalizar con imágenes y video

Abre `editar.html` en el navegador. Es un editor autocontenido con una imagen de referencia incluida. Carga fotos JPG/PNG/WebP, un video MP4/WebM y edita los textos pulsándolos. Pulsa **Descargar mi página** antes de cerrar: los cambios viven en la sesión y no se envían a GitHub. El HTML descargado incluye las imágenes, el video seleccionado y los estilos. Las fuentes y el video de muestra requieren internet si no se sustituyen. El archivo exportado no incluye el panel de edición.
