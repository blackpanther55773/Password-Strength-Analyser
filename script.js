const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggle-password');
const eyeIcon = document.getElementById('eye-icon');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

const reqLength = document.getElementById('req-length');
const reqUppercase = document.getElementById('req-uppercase');
const reqLowercase = document.getElementById('req-lowercase');
const reqNumber = document.getElementById('req-number');
const reqSpecial = document.getElementById('req-special');

const dynamicSuggestions = document.getElementById('dynamic-suggestions');
const suggestionList = document.getElementById('suggestion-list');
// Toggle Password Visibility
toggleBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
});

// Password Strength Evaluation
passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    let strength = 0;

    // Check conditions
    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    // Update requirements UI
    updateRequirement(reqLength, hasLength);
    updateRequirement(reqUppercase, hasUpper);
    updateRequirement(reqLowercase, hasLower);
    updateRequirement(reqNumber, hasNumber);
    updateRequirement(reqSpecial, hasSpecial);

    // Calculate score
    if (hasLength) strength += 1;
    if (hasUpper) strength += 1;
    if (hasLower) strength += 1;
    if (hasNumber) strength += 1;
    if (hasSpecial) strength += 1;

    // Bonus for length
    if (password.length > 12 && strength > 2) strength += 1;

    // Limit maximum strength score visually to 5 for the regular cases
    const maxUIStrength = Math.min(strength, 5);

    // Update UI based on strength
    updateStrengthUI(maxUIStrength, password.length);

    // Provide practical suggestions
    const suggestions = [];
    if (password.length > 0) {
        if (!hasLength) {
            suggestions.push("Make it at least 8 characters long.");
        } else if (password.length < 12) {
            suggestions.push("Aim for 12+ characters for better security.");
        }
        
        if (!hasUpper) {
            suggestions.push("Add at least one uppercase letter (A-Z).");
        }
        if (!hasLower) {
            suggestions.push("Add at least one lowercase letter (a-z).");
        }
        if (!hasNumber) {
            suggestions.push("Include numbers (0-9) to increase complexity.");
        }
        if (!hasSpecial) {
            suggestions.push("Use special characters (e.g. !@#$&) to make it harder to guess.");
        }
        
        if (suggestions.length > 0) {
            dynamicSuggestions.style.display = 'block';
            suggestionList.innerHTML = suggestions.map(s => `<li><i class="fa-solid fa-lightbulb"></i> ${s}</li>`).join('');
        } else {
            dynamicSuggestions.style.display = 'none';
        }
    } else {
        dynamicSuggestions.style.display = 'none';
    }
});

function updateRequirement(element, isValid) {
    const icon = element.querySelector('i');
    if (isValid) {
        element.classList.remove('invalid');
        element.classList.add('valid');
        icon.className = 'fa-solid fa-check';
    } else {
        element.classList.remove('valid');
        element.classList.add('invalid');
        icon.className = 'fa-solid fa-xmark';
    }
}

function updateStrengthUI(strength, length) {
    if (length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = '';
        return;
    }

    let percentage = 0;
    let color = '';
    let text = '';

    if (strength <= 1) {
        percentage = 20;
        color = 'var(--strength-very-weak)';
        text = 'Very Weak';
    } else if (strength === 2) {
        percentage = 40;
        color = 'var(--strength-weak)';
        text = 'Weak';
    } else if (strength === 3) {
        percentage = 60;
        color = 'var(--strength-medium)';
        text = 'Medium';
    } else if (strength === 4) {
        percentage = 80;
        color = 'var(--strength-strong)';
        text = 'Strong';
    } else {
        percentage = 100;
        color = 'var(--strength-very-strong)';
        text = 'Very Strong';
    }

    strengthBar.style.width = `${percentage}%`;
    strengthBar.style.backgroundColor = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

// Password Generator Logic
const generateBtn = document.getElementById('generate-btn');
const suggestionBox = document.getElementById('suggestion-box');
const generatedPasswordSpan = document.getElementById('generated-password');
const copyBtn = document.getElementById('copy-btn');

function generateStrongPassword() {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*(),.?\":{}|<>";
    
    const allChars = uppercase + lowercase + numbers + special;
    let newPassword = "";
    
    // Ensure at least one of each required type
    newPassword += uppercase[Math.floor(Math.random() * uppercase.length)];
    newPassword += lowercase[Math.floor(Math.random() * lowercase.length)];
    newPassword += numbers[Math.floor(Math.random() * numbers.length)];
    newPassword += special[Math.floor(Math.random() * special.length)];
    
    // Fill the rest up to 16 characters
    for (let i = 0; i < 12; i++) {
        newPassword += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle the characters
    newPassword = newPassword.split('').sort(() => 0.5 - Math.random()).join('');
    
    return newPassword;
}

generateBtn.addEventListener('click', () => {
    const newPassword = generateStrongPassword();
    generatedPasswordSpan.textContent = newPassword;
    suggestionBox.style.display = 'flex';
    
    // Optionally auto-fill it into the input
    passwordInput.value = newPassword;
    // Trigger input event to evaluate the newly generated password
    passwordInput.dispatchEvent(new Event('input'));
    
    // Reset copy button icon
    const icon = copyBtn.querySelector('i');
    icon.className = 'fa-regular fa-copy';
    icon.style.color = '';
});

copyBtn.addEventListener('click', () => {
    const textToCopy = generatedPasswordSpan.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
        const icon = copyBtn.querySelector('i');
        icon.className = 'fa-solid fa-check';
        icon.style.color = 'var(--strength-strong)';
        
        setTimeout(() => {
            icon.className = 'fa-regular fa-copy';
            icon.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy password: ', err);
    });
});
