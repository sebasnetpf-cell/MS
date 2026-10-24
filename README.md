# Agencia Nexo

Web estática en español, con identidad negro/blanco/azul y recursos visuales locales.

![Vista de la nueva portada de Nexo](assets/vista-previa.png)

## Ver y editar

Descarga el repositorio desde GitHub: Code → Download ZIP. Descomprime y abre `index.html` para consultar la web, o `editar.html` para personalizarla. El editor incorpora las imágenes y estilos en el propio archivo: permite subir el logo original, fotos y video, editar textos y descargar un HTML actualizado. Los cambios no se guardan automáticamente ni se envían a GitHub.

También puedes ejecutar `python3 -m http.server 8000 --bind 127.0.0.1` desde el repositorio.

## Actualizar el editor

Después de cambiar `index.html`, `styles.css`, `app.js`, `editor.js` o las imágenes, ejecuta `python3 build_editor.py`.

## Contenido y límites

- El símbolo del logo es una aproximación vectorial al adjunto de referencia; reemplázalo por el archivo original desde el editor. No es el original exacto.
- Las dos imágenes conceptuales fueron generadas con IA. No son trabajos de clientes ni oficinas reales. El video es una muestra CC0 externa de MDN.
- Los paquetes son propuestas, con precios y entregables pendientes de confirmar. Marcas, resultados y contacto todavía no proporcionados.
- El formulario descarga un brief local. No envía datos y no requiere backend.
- La investigación de 20 referentes está registrada en `research/ANALISIS.md`; todos los accesos fueron bloqueados por red. No se presenta como una comparación visual completada.
- El sitio no está desplegado. Subir a GitHub no activa GitHub Pages automáticamente.

## Validación realizada

Pruebas en Chromium: imágenes cargadas y sin desbordamiento horizontal a 1440, 768, 390 y 320 px; selección de paquete; descarga del brief; cambio de logo; edición de texto; exportación HTML y reapertura con imágenes incluidas y selección de paquete funcional. Sin errores JavaScript durante estas pruebas.
