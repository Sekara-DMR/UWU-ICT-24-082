// Hamburger Menu 
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('#nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Password Strength Checker
    const passwordInput = document.getElementById('password-input');
    const strengthText = document.getElementById('password-strength-text');

    if (passwordInput && strengthText) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = checkPasswordStrength(password);
            
            strengthText.textContent = strength.label;
            strengthText.className = 'strength-' + strength.level;
        });
    }

    // show and hide
    const togglePassword = document.getElementById('toggle-password');
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.textContent = type === 'password' ? 'Show' : 'Hide';
        });
    }

    // Threat Images
    const threatImages = document.querySelectorAll('.threat-image-placeholder img');
    if (threatImages.length > 0) {
        let modal = document.getElementById('image-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'image-modal';
            modal.className = 'image-modal';
            modal.innerHTML = '<div class="modal-content"><button class="modal-close">&times;</button><img id="modal-img" src="" alt="Enlarged view"></div>';
            document.body.appendChild(modal);
        }

        const modalCloseBtn = modal.querySelector('.modal-close');
        const modalImg = modal.querySelector('#modal-img');

        // Open image when click
        threatImages.forEach(img => {
            img.addEventListener('click', function() {
                modalImg.src = this.src;
                modal.classList.add('active');
            });
        });

        // Close button 
        modalCloseBtn.addEventListener('click', function() {
            modal.classList.remove('active');
        });

        // Close in background click
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('active');
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
});

// Password Strength Checker Function
function checkPasswordStrength(password) {
    if (!password) {
        return { level: 'none', label: 'Enter a password' };
    }

    let criteriaCount = 0;
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSymbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    if (hasLowercase) criteriaCount++;
    if (hasUppercase) criteriaCount++;
    if (hasNumbers) criteriaCount++;
    if (hasSymbols) criteriaCount++;

    // Password must be at least 8 characters 
    const isLongEnough = password.length >= 8;

    // Strong
    if (isLongEnough && criteriaCount === 4) {
        return { level: 'strong', label: 'Strong' };
    } 
    // Medium
    else if (isLongEnough && criteriaCount >= 3) {
        return { level: 'medium', label: 'Medium' };
    } 
    // Weak
    else {
        return { level: 'weak', label: 'Weak' };
    }
}



