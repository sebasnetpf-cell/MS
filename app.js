document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('select[name="paquete"]').value = link.dataset.plan;
}));
document.querySelector('#brief-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const text = `BRIEF PARA AGENCIA NEXO\n\nNombre: ${data.get('nombre')}\nMarca: ${data.get('marca')}\nPaquete: ${data.get('paquete')}\n\nIdea:\n${data.get('idea')}\n\nEste documento no ha sido enviado a la agencia.`;
  const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a'); link.href=url; link.download='mi-brief-nexo.txt';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
  document.querySelector('#brief-status').textContent='Descarga solicitada. Tu brief no ha sido enviado; consérvalo para compartirlo cuando se confirme el contacto de Nexo.';
});
