const phoneInput = document.getElementById('phone');
const countryCodeInput = document.getElementById('country-code');

if (phoneInput && countryCodeInput) {
  const form = phoneInput.form;
  const fullPhoneInput = document.getElementById('full-phone');

  const updateFullPhone = () => {
    if (fullPhoneInput) {
      fullPhoneInput.value = `${countryCodeInput.value}${phoneInput.value}`;
    }
  };

  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12);
    updateFullPhone();
  });

  countryCodeInput.addEventListener('input', () => {
    const digits = countryCodeInput.value.replace(/\D/g, '').slice(0, 3);
    countryCodeInput.value = digits ? `+${digits}` : '+';
    updateFullPhone();
  });

  if (form) form.addEventListener('submit', updateFullPhone);
}
