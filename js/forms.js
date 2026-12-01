'use strict';

window.addEventListener('load', () => {
  if (!document.querySelector('#enquiry')) return;
  else {
    const form = document.querySelector('#enquiry');
    const check = document.querySelector('#check-enquiry');
    const status = form.querySelector('.form-status');
    const fields = [...form.querySelectorAll('[required]')];
  }
});
const form = document.querySelector('#enquiry');
const check = document.querySelector('#check-enquiry');
const status = form.querySelector('.form-status');
const fields = [...form.querySelectorAll('[required]')];

function validateField(field) {
  const error = document.getElementById(field.id + '-error');
  const empty = !field.value.trim();
  const message = empty
    ? (field.tagName === 'SELECT' ? 'Choose a subject.' : 'Complete this field.')
    : (field.validity.typeMismatch ? 'Enter an email address in the correct format.' : '');
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !message;
}

function validateEnquiry() {
  const invalid = fields.filter(field => !validateField(field));
  if (invalid.length) {
    status.textContent = 'Review the highlighted fields.';
    invalid[0].focus();
    return;
  }
  status.textContent = 'All sample fields are valid. No enquiry was sent or stored.';
}

check.addEventListener('click', validateEnquiry);
form.addEventListener('submit', event => {
  event.preventDefault();
  validateEnquiry();
});
form.addEventListener('input', event => {
  status.textContent = '';
  if (event.target.hasAttribute('aria-invalid')) validateField(event.target);
});
form.noValidate = true;
check.type = 'submit';
check.disabled = false;
