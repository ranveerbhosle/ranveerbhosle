const form = document.getElementById('registrationForm');

// Helper to show errors
const showError = (input, message) => {
    const group = input.parentElement;
    group.classList.add('error');
    group.querySelector('.error-msg').innerText = message;
};

// Helper to reset status
const showSuccess = (input) => {
    const group = input.parentElement;
    group.classList.remove('error');
};

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop form from refreshing the page
    
    let isFormValid = true;

    // 1. Name Validation (No numbers, min 3 chars)
    const name = document.getElementById('userName');
    if (name.value.trim().length < 3) {
        showError(name, "Name is too short.");
        isFormValid = false;
    } else if (/\d/.test(name.value)) {
        showError(name, "Names usually don't have numbers!");
        isFormValid = false;
    } else {
        showSuccess(name);
    }

    // 2. Age Validation (Range 18-100)
    const age = document.getElementById('userAge');
    if (age.value < 18 || age.value > 100) {
        showError(age, "Must be between 18 and 100.");
        isFormValid = false;
    } else {
        showSuccess(age);
    }

    // 3. Mobile Validation (10 digits only)
    const mobile = document.getElementById('userMobile');
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile.value)) {
        showError(mobile, "Please enter a valid 10-digit number.");
        isFormValid = false;
    } else {
        showSuccess(mobile);
    }

    // 4. Password Strength (Upper, Lower, Number, Special)
    const pass = document.getElementById('password');
    const strongPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!strongPass.test(pass.value)) {
        showError(pass, "Need 8+ chars: Uppercase, number, & symbol.");
        isFormValid = false;
    } else {
        showSuccess(pass);
    }

    // 5. Password Match
    const confirm = document.getElementById('confirmPassword');
    if (confirm.value !== pass.value || confirm.value === "") {
        showError(confirm, "Passwords do not match.");
        isFormValid = false;
    } else {
        showSuccess(confirm);
    }

    if (isFormValid) {
        alert("Success! Form is clean and ready to send.");
        // form.submit(); // Uncomment this to actually send the data
    }
});