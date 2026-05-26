document.addEventListener('DOMContentLoaded', function() {
    const ageInput = document.getElementById('ageInput');
    const membershipCheckbox = document.getElementById('membershipCheckbox');
    const checkButton = document.getElementById('checkButton');
    const errorMessage = document.getElementById('errorMessage');
    const resultMessage = document.getElementById('resultMessage');

    // Add event listener to the check button
    checkButton.addEventListener('click', checkEligibility);

    // Allow pressing Enter to check eligibility
    ageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkEligibility();
        }
    });

    function checkEligibility() {
        // Clear previous messages
        errorMessage.classList.add('hidden');
        resultMessage.classList.add('hidden');

        // Get input values
        const ageValue = ageInput.value.trim();
        const hasMembership = membershipCheckbox.checked;

        // Validate input
        const validation = validateAge(ageValue);
        if (!validation.isValid) {
            showError(validation.message);
            return;
        }

        const age = parseInt(ageValue);

        // Check eligibility
        const isEligible = age >= 65 || hasMembership;

        // Show result
        if (isEligible) {
            showSuccess("Congratulations! You qualify for a discount.");
        } else {
            showFailure("You are not eligible for a discount at this time.");
        }
    }

    function validateAge(ageValue) {
        // Check if empty
        if (ageValue === '') {
            return {
                isValid: false,
                message: 'Please enter your age.'
            };
        }

        // Check if it's a valid number
        if (isNaN(ageValue)) {
            return {
                isValid: false,
                message: 'Age must be a valid number.'
            };
        }

        const age = parseFloat(ageValue);

        // Check if it's a positive number
        if (age < 0) {
            return {
                isValid: false,
                message: 'Age cannot be negative.'
            };
        }

        // Check if it's an integer
        if (!Number.isInteger(age)) {
            return {
                isValid: false,
                message: 'Age must be a whole number.'
            };
        }

        return { isValid: true };
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    function showSuccess(message) {
        resultMessage.textContent = message;
        resultMessage.classList.remove('hidden', 'not-eligible');
        resultMessage.classList.add('eligible');
    }

    function showFailure(message) {
        resultMessage.textContent = message;
        resultMessage.classList.remove('hidden', 'eligible');
        resultMessage.classList.add('not-eligible');
    }
});
