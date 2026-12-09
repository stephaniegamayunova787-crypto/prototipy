const form = document.querySelector('#request-form');
const kind = document.querySelector('#kind');
const phone = document.querySelector('#phone');
const taskHint = document.querySelector('#task-hint');
const status = document.querySelector('#request-status');

const taskHints = {
  'Дом или квартира': 'Например, нужно заменить проводку в доме или установить розетки в квартире.',
  'Организация': 'Напишите тип объекта, район и нужные работы. Упомяните схему или перечень работ, если они есть.',
};

if (form) {
  function updateHint() {
    taskHint.textContent = taskHints[kind.value] || 'Напишите, где нужны работы и что нужно сделать.';
    status.hidden = true;
  }

  for (const link of document.querySelectorAll('a[data-kind]')) {
    link.addEventListener('click', () => {
      kind.value = link.dataset.kind;
      updateHint();
    });
  }

  kind.addEventListener('change', updateHint);
  form.addEventListener('input', () => {
    phone.setCustomValidity('');
    status.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const digits = phone.value.replace(/\D/g, '');
    if (!/^[+()\d\s-]+$/.test(phone.value) || digits.length !== 11) {
      phone.setCustomValidity('Введите номер из 11 цифр.');
      phone.reportValidity();
      return;
    }

    status.textContent = 'Форма заполнена. Данные никуда не отправлены.';
    status.hidden = false;
  });
}

const mobileCall = document.querySelector('.mobile-call');
const heroCall = document.querySelector('.hero .button-call');
if ('IntersectionObserver' in window) {
  mobileCall.hidden = true;
  const observeCall = new IntersectionObserver(([entry]) => {
    mobileCall.hidden = entry.boundingClientRect.bottom > 0;
  });
  observeCall.observe(heroCall);
}
