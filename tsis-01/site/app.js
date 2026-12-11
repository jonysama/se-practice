const dictionary = window.translations;
const form = document.querySelector('#project-search');
const query = document.querySelector('#query');
const feedback = document.querySelector('#feedback');
const cards = [...document.querySelectorAll('[data-project]')];
let language = 'en';
let mode = 'all';
let term = '';
function renderResults() {
  const text = dictionary[language];
  let count = 0;
  for (const card of cards) {
    const visible = mode !== 'search' || card.textContent.toLocaleLowerCase().includes(term);
    card.hidden = !visible;
    if (visible) count++;
  }
  feedback.textContent = mode === 'empty' ? text.empty : mode === 'all' ? text.all : count ? text.found + ' ' + count : text.noResults;
}
function setLanguage(code) {
  if (!Object.hasOwn(dictionary, code)) return;
  language = code;
  const text = dictionary[code];
  document.documentElement.lang = code;
  document.title = text.title;
  document.querySelector('meta[name="description"]').content = text.description;
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = text[el.dataset.i18n];
  for (const el of document.querySelectorAll('[data-placeholder]')) el.placeholder = text[el.dataset.placeholder];
  for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', text[el.dataset.label]);
  for (const button of document.querySelectorAll('[data-lang]')) button.setAttribute('aria-pressed', String(button.dataset.lang === code));
  if (mode === 'search') { mode = 'all'; term = ''; query.value = ''; }
  renderResults();
}
for (const button of document.querySelectorAll('[data-lang]')) button.addEventListener('click', () => setLanguage(button.dataset.lang));
form.addEventListener('submit', event => {
  event.preventDefault();
  term = query.value.trim().toLocaleLowerCase();
  mode = term ? 'search' : 'empty';
  renderResults();
});
form.addEventListener('reset', () => { mode = 'all'; term = ''; renderResults(); });
setLanguage('en');
for (const control of form.querySelectorAll('input, button')) control.disabled = false;
