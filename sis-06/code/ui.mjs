import { estimate } from './logic.mjs';
const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  result.textContent = estimate(data.get('quantity'), data.get('size'), data.get('status'));
});
form.addEventListener('input', () => { result.textContent = ''; });
