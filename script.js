document.querySelector('.form-card').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  const original = button.textContent;
  button.textContent = 'Solicitação enviada';
  setTimeout(() => button.textContent = original, 2200);
});