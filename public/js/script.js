
(() => {
  'use strict';

  const forms = document.querySelectorAll('form[data-bs-validate]');

  for (const form of forms) {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    });

    form.addEventListener('input', (event) => {
      const control = event.target;

      if (control.willValidate) {
        control.setAttribute(
          'aria-invalid',
          String(!control.validity.valid)
        );
      }
    });
  }
})();
