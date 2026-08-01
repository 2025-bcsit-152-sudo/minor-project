// dark and light toggles(adhyaro/ujyalo button)

const html = document.documentElement;
const toggleBtn = document.getElementById('theme-toggle');

// Check if a theme was saved before, otherwise default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
toggleBtn.textContent = savedTheme === 'dark' ? '🌙':'☀️' ;

// When the button is clicked, switch the theme and save it
toggleBtn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  toggleBtn.textContent = newTheme === 'dark' ? '🌙':'☀️' ;
});

//  Form validation (Contact + Registration) 


function showError(inputEl, errorEl, message) {
  inputEl.parentElement.classList.add('invalid');
  errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
  inputEl.parentElement.classList.remove('invalid');
  errorEl.textContent = '';
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

//  for Contact form 
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const cName = document.getElementById('c-name');
  const cEmail = document.getElementById('c-email');
  const cMessage = document.getElementById('c-message');
  const cNameError = document.getElementById('c-name-error');
  const cEmailError = document.getElementById('c-email-error');
  const cMessageError = document.getElementById('c-message-error');
  const contactSuccess = document.getElementById('contact-success');

  cName.addEventListener('input', () => {
    if (cName.value.trim() === '') {
      showError(cName, cNameError, 'Name is required.');
    } else {
      clearError(cName, cNameError);
    }
  });

  cEmail.addEventListener('input', () => {
    if (!isValidEmail(cEmail.value.trim())) {
      showError(cEmail, cEmailError, 'Enter a valid email address.');
    } else {
      clearError(cEmail, cEmailError);
    }
  });

  cMessage.addEventListener('input', () => {
    if (cMessage.value.trim().length < 10) {
      showError(cMessage, cMessageError, 'Message should be at least 10 characters.');
    } else {
      clearError(cMessage, cMessageError);
    }
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (cName.value.trim() === '') {
      showError(cName, cNameError, 'Name is required.');
      valid = false;
    }
    if (!isValidEmail(cEmail.value.trim())) {
      showError(cEmail, cEmailError, 'Enter a valid email address.');
      valid = false;
    }
    if (cMessage.value.trim().length < 10) {
      showError(cMessage, cMessageError, 'Message should be at least 10 characters.');
      valid = false;
    }

    if (valid) {
      contactSuccess.textContent = 'Message sent! I will get back to you soon.';
      contactForm.reset();
    } else {
      contactSuccess.textContent = '';
    }
  });
}

// for registration 
const registerForm = document.getElementById('register-form');

if (registerForm) {
  const rName = document.getElementById('r-name');
  const rEmail = document.getElementById('r-email');
  const rPassword = document.getElementById('r-password');
  const rNameError = document.getElementById('r-name-error');
  const rEmailError = document.getElementById('r-email-error');
  const rPasswordError = document.getElementById('r-password-error');
  const registerSuccess = document.getElementById('register-success');

  rName.addEventListener('input', () => {
    if (rName.value.trim() === '') {
      showError(rName, rNameError, 'Full name is required.');
    } else {
      clearError(rName, rNameError);
    }
  });

  rEmail.addEventListener('input', () => {
    if (!isValidEmail(rEmail.value.trim())) {
      showError(rEmail, rEmailError, 'Enter a valid email address.');
    } else {
      clearError(rEmail, rEmailError);
    }
  });

  rPassword.addEventListener('input', () => {
    if (rPassword.value.length < 6) {
      showError(rPassword, rPasswordError, 'Password must be at least 6 characters.');
    } else {
      clearError(rPassword, rPasswordError);
    }
  });

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (rName.value.trim() === '') {
      showError(rName, rNameError, 'Full name is required.');
      valid = false;
    }
    if (!isValidEmail(rEmail.value.trim())) {
      showError(rEmail, rEmailError, 'Enter a valid email address.');
      valid = false;
    }
    if (rPassword.value.length < 6) {
      showError(rPassword, rPasswordError, 'Password must be at least 6 characters.');
      valid = false;
    }

    if (valid) {
      registerSuccess.textContent = 'Registered! You will receive updates by email.';
      registerForm.reset();
    } else {
      registerSuccess.textContent = '';
    }
  });
}