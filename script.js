const registrationForm = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

const fields = [
    ["firstname", "firstnameError", "First name"],
    ["surname", "surnameError", "Surname"],
    ["idnumber", "iderror", "National ID number"],
    ["dob", "dobError", "Date of birth"],
    ["phone", "phoneError", "Phone number"],
    ["email", "emailError", "Email address"],
    ["username", "usernameError", "Username"],
    ["password", "passwordError", "Password"],
    ["confirmPassword", "confirmPasswordError", "Confirm password"]
];

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.add("invalid");
}

function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.classList.remove("invalid");
}

function validateField(input, errorId, fieldName) {
    if (!input.value.trim()) {
        showError(input, errorId, `${fieldName} is required.`);
        return false;
    }

    clearError(input, errorId);
    return true;
}

function validateForm() {
    let isValid = true;

    fields.forEach(([id, errorId, fieldName]) => {
        const input = document.getElementById(id);
        if (!validateField(input, errorId, fieldName)) {
            isValid = false;
        }
    });

    const idnumber = document.getElementById("idnumber");
    if (idnumber.value.trim() && !/^\d{8}$/.test(idnumber.value.trim())) {
        showError(idnumber, "iderror", "National ID must be 8 digits.");
        isValid = false;
    }

    const phone = document.getElementById("phone");
    if (phone.value.trim() && !/^(?:\+?254|0)\d{9}$/.test(phone.value.trim().replace(/\s/g, ""))) {
        showError(phone, "phoneError", "Enter a valid phone number.");
        isValid = false;
    }

    const email = document.getElementById("email");
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError(email, "emailError", "Enter a valid email address.");
        isValid = false;
    }

    const password = document.getElementById("password");
    if (password.value && !/(?=.*[A-Za-z])(?=.*\d).{8,}/.test(password.value)) {
        showError(password, "passwordError", "Use at least 8 characters with a letter and a number.");
        isValid = false;
    }

    const confirmPassword = document.getElementById("confirmPassword");
    if (confirmPassword.value && confirmPassword.value !== password.value) {
        showError(confirmPassword, "confirmPasswordError", "Passwords do not match.");
        isValid = false;
    }

    const terms = document.getElementById("terms");
    const termsError = document.getElementById("termsError");
    if (!terms.checked) {
        termsError.textContent = "You must agree to the terms.";
        isValid = false;
    } else {
        termsError.textContent = "";
    }

    return isValid;
}

registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.classList.remove("success-message-show");

    if (validateForm()) {
        successMessage.textContent = "Account created successfully.";
        successMessage.classList.add("success-message-show");
    }
});

registrationForm.addEventListener("reset", () => {
    fields.forEach(([id, errorId]) => {
        const input = document.getElementById(id);
        clearError(input, errorId);
    });
    document.getElementById("termsError").textContent = "";
    successMessage.textContent = "";
    successMessage.classList.remove("success-message-show");
});

document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
});

const currentYear = document.getElementById("currentYear");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
