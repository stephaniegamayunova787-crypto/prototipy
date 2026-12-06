const form = document.querySelector('#request-form');
const kind = document.querySelector('#kind');
const phone = document.querySelector('#phone');
const status = document.querySelector('#request-status');

for (const link of document.querySelectorAll('a[data-kind]')) {
  link.addEventListener('click', () => {
    kind.value = link.dataset.kind;
    status.hidden = true;
  });
}

phone.addEventListener('input', () => {
  phone.setCustomValidity('');
  status.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!/^[+()\d\s-]+$/.test(phone.value) || phone.value.replace(/\D/g, '').length !== 11) {
    phone.setCustomValidity('Введите номер из 11 цифр.');
    phone.reportValidity();
    return;
  }

  status.textContent = 'Форма заполнена. Это демонстрация, данные никуда не отправлены.';
  status.hidden = false;
});
