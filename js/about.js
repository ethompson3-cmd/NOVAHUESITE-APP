const profileButton = document.querySelector('#load-github-profile');
const profileStatus = document.querySelector('#github-profile-status');
const profileLink = document.querySelector('#github-profile-link');

profileButton.addEventListener('click', async () => {
profileStatus.textContent = 'Loading GitHub profile…';
profileLink.hidden = true;

try {
const response = await fetch('https://api.github.com/users/ethompson3-cmd');

if (!response.ok) {
throw new Error('GitHub profile request failed');
}

const profile = await response.json();
profileStatus.textContent =
`${profile.name || profile.login} has ${profile.public_repos} public repositories.`;
profileLink.hidden = false;
} catch {
profileStatus.textContent = 'Could not load the GitHub profile. Please try again.';
}
});
</script>
</main>

<footer class="about-footer" style="background-color:#211433; color:#ffffff;">
<p style="color:#ffffff; background-color:#211433;">
  © Nova Hue · Capture Your Prism
</p>
</footer>

<script>
'use strict';

const contactForm = document.getElementById('contact-form');

const formFields = [
{input: 'full-name', error: 'name-error'},
{input: 'email', error: 'email-error'},
{input: 'contact-reason', error: 'reason-error'},
{input: 'message', error: 'message-error'}
];

function validateField(field) {
const input = document.getElementById(field.input);
const error = document.getElementById(field.error);

let errorMessage = '';

if (!input.value.trim()) {
errorMessage = 'This field is required.';
} else if (!input.validity.valid) {
errorMessage = input.validity.typeMismatch
? 'Please enter a valid email address.'
: 'Please check this field.';
}

error.textContent = errorMessage;

if (errorMessage) {
input.setAttribute('aria-invalid', 'true');
} else {
input.removeAttribute('aria-invalid');
}

return !errorMessage;
}

formFields.forEach(field => {
const input = document.getElementById(field.input);

input.addEventListener('blur', () => {
validateField(field);
});

input.addEventListener('input', () => {
if (input.hasAttribute('aria-invalid')) {
validateField(field);
}
});

input.addEventListener('change', () => {
validateField(field);
});
});

contactForm.addEventListener('submit', event => {
event.preventDefault();

let formIsValid = true;
let firstInvalidField = null;

formFields.forEach(field => {
if (!validateField(field)) {
formIsValid = false;

if (!firstInvalidField) {
firstInvalidField =
document.getElementById(field.input);
}
}
});

const status = document.getElementById('form-status');

if (!formIsValid) {
status.textContent =
'Please correct the highlighted fields before submitting.';

firstInvalidField.focus();
return;
}

status.textContent =
'Your form passed validation. This is a demonstration form, so no message was sent.';

contactForm.reset();

formFields.forEach(field => {
document.getElementById(field.input)
.removeAttribute('aria-invalid');

document.getElementById(field.error)
.textContent = '';
});
});
