const panel = document.querySelector('#editor');
const status = document.querySelector('#editor-status');
function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.readAsDataURL(file);
  });
}
panel.addEventListener('change', async event => {
  const input = event.target;
  const file = input.files?.[0];
  if (!file) return;
  const video = input.dataset.target === 'video';
  if (!(video ? ['video/mp4','video/webm'] : ['image/jpeg','image/png','image/webp']).includes(file.type)) {
    status.textContent = video ? 'Usa un video MP4 o WebM.' : 'Usa una imagen JPG, PNG o WebP.';
    input.value = '';
    return;
  }
  if (file.size > (video ? 30 : 10) * 1024 * 1024) {
    status.textContent = video ? 'El video debe pesar menos de 30 MB.' : 'La imagen debe pesar menos de 10 MB.';
    input.value = '';
    return;
  }
  try {
    const data = await readFile(file);
    if (video) {
      const player = document.querySelector('video');
      player.querySelectorAll('source').forEach(node => node.remove());
      player.src = data;
      player.load();
    } else if (input.dataset.target === 'poster') {
      document.querySelector('video').poster = data;
    } else {
      document.querySelectorAll(input.dataset.target).forEach(image => {
        image.src = data;
        image.alt = input.dataset.target === '.brand-mark' ? 'Logo de Agencia Nexo' : 'Imagen seleccionada para Nexo';
      });
    }
    status.textContent = 'Cambio aplicado. Descarga la página para conservarlo; al cerrar se pierde.';
  } catch (error) { status.textContent = error.message; }
});
document.querySelector('#download-page').addEventListener('click', () => {
  const copy = document.documentElement.cloneNode(true);
  copy.querySelector('#editor').remove();
  copy.querySelectorAll('script[data-editor]').forEach(node => node.remove());
  copy.querySelectorAll('[contenteditable]').forEach(node => node.removeAttribute('contenteditable'));
  const blob = new Blob(['<!doctype html>\n' + copy.outerHTML], {type:'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nexo-personalizado.html';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  status.textContent = 'Descarga solicitada. Conserva el HTML descargado con tus cambios.';
});
