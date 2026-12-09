// Contact form validation.
// This is a demonstration only: the form checks what you typed but does not send anything.

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');

    if (!form) return;

    form.addEventListener('submit', function (event) {
        // Stop the page from reloading
        event.preventDefault();

        clearErrors();
        hideMessage();

        // We remember the first field with a problem so we can move the cursor there
        let firstError = null;

        // First name is required
        const firstName = document.getElementById('first-name');
        if (firstName.value.trim() === '') {
            showError(firstName, 'Enter your first name.');
            if (firstError === null) firstError = firstName;
        }

        // Last name is required
        const lastName = document.getElementById('last-name');
        if (lastName.value.trim() === '') {
            showError(lastName, 'Enter your last name.');
            if (firstError === null) firstError = lastName;
        }

        // Email is required and must look like name@example.com
        const email = document.getElementById('email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            showError(email, 'Enter your email address.');
            if (firstError === null) firstError = email;
        } else if (!emailPattern.test(email.value.trim())) {
            showError(email, 'Enter an email like name@example.com.');
            if (firstError === null) firstError = email;
        }

        // Phone is optional, but if it is filled in it must look like a phone number
        const phone = document.getElementById('phone');
        const phonePattern = /^[\d\+\-\s\(\)]{7,15}$/;
        if (phone.value.trim() !== '' && !phonePattern.test(phone.value.trim())) {
            showError(phone, 'Enter a phone number using 7 to 15 digits.');
            if (firstError === null) firstError = phone;
        }

        // An inquiry type must be picked
        const inquiryType = document.getElementById('inquiry-type');
        if (inquiryType.value === '') {
            showError(inquiryType, 'Choose an inquiry type.');
            if (firstError === null) firstError = inquiryType;
        }

        // The message needs at least 10 characters
        const message = document.getElementById('message');
        if (message.value.trim() === '') {
            showError(message, 'Write a message.');
            if (firstError === null) firstError = message;
        } else if (message.value.trim().length < 10) {
            showError(message, 'Write at least 10 characters.');
            if (firstError === null) firstError = message;
        }

        if (firstError === null) {
            // Empty the form first, because resetting also hides the message box
            form.reset();
            showMessage('success', 'Thanks! Your message looks good. This is a demonstration, so nothing was sent.');
        } else {
            showMessage('error', 'Some fields need fixing. Check the message under each one.');
            firstError.focus();
        }
    });

    // The Reset button also clears the error messages
    form.addEventListener('reset', function () {
        clearErrors();
        hideMessage();
    });

    // Marks one field as wrong and writes the message under it
    function showError(field, text) {
        const errorText = document.getElementById(field.id + '-error');
        field.classList.add('input-error');
        field.setAttribute('aria-invalid', 'true');
        errorText.textContent = text;
    }

    // Removes every error from the form
    function clearErrors() {
        const fields = form.querySelectorAll('input, select, textarea');
        for (let i = 0; i < fields.length; i++) {
            fields[i].classList.remove('input-error');
            fields[i].removeAttribute('aria-invalid');
        }

        const errorTexts = form.querySelectorAll('.error-msg');
        for (let i = 0; i < errorTexts.length; i++) {
            errorTexts[i].textContent = '';
        }
    }

    // Shows the green (success) or red (error) box above the form
    function showMessage(type, text) {
        formMessage.className = 'form-message ' + type;
        formMessage.textContent = text;
        formMessage.hidden = false;
    }

    function hideMessage() {
        formMessage.textContent = '';
        formMessage.hidden = true;
    }
});
