"""Construye un editor autocontenido desde la página actual. Sin dependencias."""
from pathlib import Path
import base64,re,mimetypes
root=Path(__file__).resolve().parent
s=(root/'index.html').read_text()
s=s.replace('<link rel="stylesheet" href="styles.css">','<style>'+(root/'styles.css').read_text()+'</style>')
s=s.replace('<script src="app.js"></script>','<script>'+(root/'app.js').read_text()+'</script>')
for name in ['nexo-mark.svg','nexo-sculpture.png','estudio-nexo.png']:
 p=root/'assets'/name
 data='data:'+mimetypes.guess_type(name)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
 s=s.replace('assets/'+name,data)
panel='''<aside id="editor" class="editor" aria-label="Editor de Nexo"><h2>Hazla tuya.</h2><p>Sube tu logo original, fotos y video. Pulsa los textos para editarlos. Los cambios se procesan en tu navegador; descarga la página antes de cerrar para conservarlos. El símbolo inicial es una aproximación vectorial al logo de referencia: reemplázalo por tu archivo original.</p><div class="editor-controls"><label>Tu logo original<input type="file" accept="image/jpeg,image/png,image/webp" data-target=".brand-mark"></label><label>Imagen de portada<input type="file" accept="image/jpeg,image/png,image/webp" data-target=".hero-photo"></label><label>Imagen de galería 1<input type="file" accept="image/jpeg,image/png,image/webp" data-target=".photo img"></label><label>Imagen de galería 2<input type="file" accept="image/jpeg,image/png,image/webp" data-target=".project-studio img"></label><label>Portada del video<input type="file" accept="image/jpeg,image/png,image/webp" data-target="poster"></label><label>Video MP4 o WebM<input type="file" accept="video/mp4,video/webm" data-target="video"></label><button type="button" id="download-page">Descargar mi página</button></div><p id="editor-status" role="status">Imágenes: máximo 10 MB. Video: máximo 30 MB. El video de muestra requiere internet hasta que lo reemplaces.</p></aside>'''
s=re.sub(r'<(h1|h2|h3|p|li)(?=[ >])',r'<\1 contenteditable="true"',s)
s=s.replace('<div class="price">','<div class="price" contenteditable="true">')
s=s.replace('<body>','<body>'+panel)
s=s.replace('</body>','<script data-editor>'+(root/'editor.js').read_text()+'</script></body>')
(root/'editar.html').write_text(s)
print('editar.html actualizado')
