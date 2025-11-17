// Function to handle successful login/registration
function handleLoginSuccess(userData) {
    // Store user data and login state
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    // Check for pending purchase in cart
    const pendingPurchase = localStorage.getItem('pendingPurchase');
    
    // Get redirect URL from query parameters or default to index.html
    const urlParams = new URLSearchParams(window.location.search);
    let redirectUrl = urlParams.get('redirect') || 'index.html';
    
    // If there was a pending purchase, add it to the cart
    if (pendingPurchase) {
        try {
            const product = JSON.parse(pendingPurchase);
            // Here you would typically add the product to the user's cart
            // For now, we'll just log it
            console.log('Adding pending purchase to cart:', product);
        } catch (e) {
            console.error('Error processing pending purchase:', e);
        }
        localStorage.removeItem('pendingPurchase');
    }
    
    // Redirect to the intended page
    window.location.href = redirectUrl.startsWith('http') ? redirectUrl : 
                         (redirectUrl.startsWith('/') ? redirectUrl : '/' + redirectUrl);
}

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const urlParams = new URLSearchParams(window.location.search);
    
    // If user is already logged in, redirect them
    if (isLoggedIn) {
        const redirectUrl = urlParams.get('redirect') || 'index.html';
        window.location.href = redirectUrl.startsWith('http') ? redirectUrl : (redirectUrl.startsWith('/') ? redirectUrl : '/' + redirectUrl);
        return;
    }

    // DOM Elements
    const signInBtn = document.getElementById('sign-in-btn');
    const signUpBtn = document.getElementById('sign-up-btn');
    const container = document.querySelector('.container');
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');

    // Check URL parameters to determine which form to show
    const formType = urlParams.get('form');
    
    if (formType === 'signup') {
        container.classList.add('sign-up-mode');
    } else if (formType === 'signin') {
        container.classList.remove('sign-up-mode');
    }
    
    // Update URL hash when switching forms
    if (signUpBtn) {
        signUpBtn.addEventListener('click', () => {
            container.classList.add('sign-up-mode');
            window.location.hash = 'signup';
        });
    }
    
    // Toggle between sign-in and sign-up forms
    if (signUpBtn) {
        signUpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            container.classList.add('sign-up-mode');
            // Update URL without page reload
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set('form', 'signup');
            window.history.pushState({}, '', newUrl);
        });
    }
    
    if (signInBtn) {
        signInBtn.addEventListener('click', (e) => {
            e.preventDefault();
            container.classList.remove('sign-up-mode');
            // Update URL without page reload
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set('form', 'signin');
            window.history.pushState({}, '', newUrl);
        });
    }

    // Form Submission
    if (signInForm) {
        signInForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = signInForm.querySelector('input[type="text"]').value;
            const password = signInForm.querySelector('input[type="password"]').value;
            
            // Basic validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // For demo purposes, create a user object
            const user = {
                name: email.split('@')[0],
                email: email,
                id: Date.now().toString()
            };
            
            // Handle successful login
            handleLoginSuccess(user);
        });
    }

    if (signUpForm) {
        signUpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = signUpForm.querySelector('input[type="text"]').value;
            const email = signUpForm.querySelector('input[type="email"]').value;
            const password = signUpForm.querySelector('input[type="password"]').value;
            const confirmPassword = signUpForm.querySelectorAll('input[type="password"]')[1].value;
            
            // Basic validation
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // For demo purposes, create a user object
            const user = { 
                name: name,
                email: email,
                id: Date.now().toString()
            };
            
            // Handle successful registration and login
            handleLoginSuccess(user);
        });
    }

    // Social Media Login Buttons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = e.currentTarget.querySelector('i').classList[1];
            switch(platform) {
                case 'bxl-google':
                    alert('Redirecting to Google login...');
                    // window.location.href = 'YOUR_GOOGLE_AUTH_ENDPOINT';
                    break;
                case 'bxl-facebook':
                    alert('Redirecting to Facebook login...');
                    // window.location.href = 'YOUR_FACEBOOK_AUTH_ENDPOINT';
                    break;
                case 'bxl-twitter':
                    alert('Redirecting to Twitter login...');
                    // window.location.href = 'YOUR_TWITTER_AUTH_ENDPOINT';
                    break;
            }
        });
    });

    // Forgot Password Link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            const email = prompt('Please enter your email address:');
            if (email) {
                // Here you would typically send a password reset email
                console.log('Password reset requested for:', email);
                alert('If an account exists with this email, you will receive a password reset link.');
            }
        });
    }
});
