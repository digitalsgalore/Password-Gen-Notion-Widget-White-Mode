const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const passwordDisplay = document.getElementById('passwordDisplay');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const errorMessage = document.getElementById('errorMessage');

// Character sets
const charSets = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?'
};

const similarChars = 'il1Lo0O';
const sequenceChars = {
    'a': 'b', 'b': 'c', 'c': 'd', 'd': 'e', 'e': 'f', 'f': 'g', 'g': 'h', 'h': 'i',
    'A': 'B', 'B': 'C', 'C': 'D', 'D': 'E', 'E': 'F', 'F': 'G', 'G': 'H', 'H': 'I',
    '0': '1', '1': '2', '2': '3', '3': '4', '4': '5', '5': '6', '6': '7', '7': '8', '8': '9'
};

lengthSlider.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

function generatePassword() {
    errorMessage.textContent = '';
    const length = parseInt(lengthSlider.value);
    const useLowecase = document.getElementById('lowercase').checked;
    const useUppercase = document.getElementById('uppercase').checked;
    const useNumbers = document.getElementById('numbers').checked;
    const useSymbols = document.getElementById('symbols').checked;
    const noSimilar = document.getElementById('noSimilar').checked;
    const noRepeat = document.getElementById('noRepeat').checked;
    const noSequence = document.getElementById('noSequence').checked;
    const letterFirst = document.getElementById('letterFirst').checked;

    // Validate at least one character type is selected
    if (!useLowecase && !useUppercase && !useNumbers && !useSymbols) {
        errorMessage.textContent = 'Select at least one character type';
        passwordDisplay.textContent = '';
        return;
    }

    // Build character pool
    let charPool = '';
    if (useLowecase) charPool += charSets.lowercase;
    if (useUppercase) charPool += charSets.uppercase;
    if (useNumbers) charPool += charSets.numbers;
    if (useSymbols) charPool += charSets.symbols;

    // Remove similar characters if enabled
    if (noSimilar) {
        charPool = charPool.split('').filter(char => !similarChars.includes(char)).join('');
    }

    // Check if pool is large enough for no repeat option
    if (noRepeat && length > charPool.length) {
        errorMessage.textContent = `Password length exceeds available characters (${charPool.length} available)`;
        passwordDisplay.textContent = '';
        return;
    }

    // Generate password
    let password = '';
    let attempts = 0;
    const maxAttempts = 1000;

    while (password.length < length && attempts < maxAttempts) {
        attempts++;
        let char = charPool[Math.floor(Math.random() * charPool.length)];

        // Check no repeat
        if (noRepeat && password.includes(char)) {
            continue;
        }

        // Check no sequence
        if (noSequence && password.length > 0) {
            const lastChar = password[password.length - 1];
            if (sequenceChars[lastChar] === char) {
                continue;
            }
        }

        password += char;
    }

    // If letter first option is enabled
    if (letterFirst && password.length > 0) {
        let firstChar = password[0];
        if (!/[a-zA-Z]/.test(firstChar)) {
            let letterPool = '';
            if (useLowecase) letterPool += charSets.lowercase;
            if (useUppercase) letterPool += charSets.uppercase;
            if (noSimilar) {
                letterPool = letterPool.split('').filter(char => !similarChars.includes(char)).join('');
            }
            if (letterPool.length > 0) {
                firstChar = letterPool[Math.floor(Math.random() * letterPool.length)];
                password = firstChar + password.slice(1);
            }
        }
    }

    if (password.length < length) {
        errorMessage.textContent = 'Could not generate password with selected options. Try adjusting constraints.';
        passwordDisplay.textContent = '';
        return;
    }

    passwordDisplay.textContent = password;
}

function copyPassword() {
    const password = passwordDisplay.textContent;
    if (password && password !== 'Click Generate') {
        navigator.clipboard.writeText(password).then(() => {
            const notification = document.createElement('div');
            notification.className = 'copy-notification';
            notification.textContent = 'Copied to clipboard!';
            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 3000);
        });
    }
}

// Generate initial password
generatePassword();
