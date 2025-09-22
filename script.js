// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // The mobile-auth div is now handled by CSS display property based on screen size
        // and its content changes dynamically after login.
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Reusable search function
function performSearch(inputSelector, cardsSelector) {
    const searchInput = document.querySelector(inputSelector);
    const cards = document.querySelectorAll(cardsSelector);

    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = searchInput.value.toLowerCase();
            
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Simulate user data and login state
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

const defaultProfilePic = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';

// Function to update header buttons based on login state
function updateAuthButtons() {
    const authButtonsContainer = document.querySelector('.auth-buttons');
    const mobileAuthContainer = document.querySelector('.mobile-auth');
    const navMenuUl = document.querySelector('.nav-menu');

    if (isLoggedIn && currentUser) {
        // Desktop buttons
        if (authButtonsContainer) {
            authButtonsContainer.innerHTML = `
                <a href="#" class="btn btn-outline" id="logout-btn">Logout</a>
                <a href="update-profile.html" class="btn">My Profile</a>
            `;
            authButtonsContainer.querySelector('#logout-btn').addEventListener('click', logout);
        }
        // Mobile buttons
        if (mobileAuthContainer) {
            mobileAuthContainer.innerHTML = `
                <a href="#" class="btn btn-outline" id="mobile-logout-btn">Logout</a>
                <a href="update-profile.html" class="btn">My Profile</a>
            `;
            mobileAuthContainer.querySelector('#mobile-logout-btn').addEventListener('click', logout);
        }

        // Add "My Profile" to main nav for desktop if not already there
        if (!navMenuUl.querySelector('a[href="update-profile.html"]')) {
             const profileLi = document.createElement('li');
             profileLi.innerHTML = '<a href="update-profile.html">My Profile</a>';
             navMenuUl.appendChild(profileLi);
        }

    } else {
        // Desktop buttons
        if (authButtonsContainer) {
            authButtonsContainer.innerHTML = `
                <a href="login.html" class="btn btn-outline">Login</a>
                <a href="register.html" class="btn">Register</a>
            `;
        }
        // Mobile buttons
        if (mobileAuthContainer) {
            mobileAuthContainer.innerHTML = `
                <a href="login.html" class="btn btn-outline">Login</a>
                <a href="register.html" class="btn">Register</a>
            `;
        }

        // Remove "My Profile" from main nav if present
        const existingProfileLink = navMenuUl.querySelector('a[href="update-profile.html"]');
        if (existingProfileLink && existingProfileLink.parentElement) {
            existingProfileLink.parentElement.remove();
        }
    }
}

// Login function
function login(user) {
    isLoggedIn = true;
    currentUser = user;
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateAuthButtons();
    window.location.href = 'index.html'; // Redirect to home or dashboard
}

// Logout function
function logout(e) {
    e.preventDefault();
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    updateAuthButtons();
    alert('Logged out successfully.');
    window.location.href = 'index.html'; // Redirect to home page after logout
}

document.addEventListener('DOMContentLoaded', () => {
    updateAuthButtons(); // Set initial button state

    // Existing search functionality
    const alumniSearchInput = document.querySelector('.alumni-directory .alumni-search-input');
    const alumniSearchBtn = document.querySelector('.alumni-directory .alumni-search-btn');
    const alumniCards = document.querySelectorAll('.alumni-card');

    if (alumniSearchBtn && alumniSearchInput) {
        function performAlumniSearch() {
            const searchTerm = alumniSearchInput.value.toLowerCase();
            
            alumniCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        alumniSearchBtn.addEventListener('click', performAlumniSearch);
        alumniSearchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performAlumniSearch();
            }
        });
    }

    // Call the reusable search function for other pages
    performSearch('#job-search', '.job-card');
    performSearch('#mentor-search', '.mentor-card');

    // Form validation for login and register pages
    const loginForm = document.querySelector('#login-form');
    const registerForm = document.querySelector('#register-form');
    const updateProfileForm = document.querySelector('#update-profile-form'); // New form

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('#email').value;
            const password = loginForm.querySelector('#password').value;
            const userType = loginForm.querySelector('input[name="user-type"]:checked').value;
            
            // Basic validation
            if (email === '' || password === '') {
                alert('Please fill in all fields.');
                return;
            }

            // Simulate login process (replace with real authentication)
            if (userType === 'student' && email === 'student@alum.com' && password === 'password') {
                const user = { 
                    name: "Alumni Student", 
                    email: email, 
                    type: userType, 
                    graduationYear: 2018,
                    currentCompany: "Example Corp",
                    profilePicture: defaultProfilePic
                };
                login(user); // Use the new login function
                alert('Student Login Successful! Redirecting to home...');
            } else if (userType === 'admin' && email === 'admin@alum.com' && password === 'adminpass') {
                const user = { 
                    name: "College Admin", 
                    email: email, 
                    type: userType, 
                    graduationYear: null,
                    currentCompany: null,
                    profilePicture: defaultProfilePic
                };
                login(user); // Use the new login function
                alert('Admin Login Successful! Redirecting to home...');
            } else {
                alert('Invalid credentials or user type.');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = registerForm.querySelector('#name').value;
            const email = registerForm.querySelector('#email').value;
            const password = registerForm.querySelector('#password').value;
            const confirmPassword = registerForm.querySelector('#confirm-password').value;
            const graduationYear = registerForm.querySelector('#graduation-year').value;
            const currentCompany = registerForm.querySelector('#current-company').value;
            const profilePictureInput = registerForm.querySelector('#profile-picture');
            let profilePicture = defaultProfilePic; // Default picture

            if (name === '' || email === '' || password === '' || confirmPassword === '' || graduationYear === '') {
                alert('Please fill in all required fields.');
                return;
            }
            if (password !== confirmPassword) {
                alert('Passwords do not match.');
                return;
            }

            // Simulate file upload (in a real app, this would upload to a server)
            if (profilePictureInput && profilePictureInput.files && profilePictureInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    profilePicture = e.target.result; // Store base64 string for demo
                    finalizeRegistration(name, email, password, graduationYear, currentCompany, profilePicture);
                };
                reader.readAsDataURL(profilePictureInput.files[0]);
            } else {
                finalizeRegistration(name, email, password, graduationYear, currentCompany, profilePicture);
            }
        });

        function finalizeRegistration(name, email, password, graduationYear, currentCompany, profilePicture) {
            // In a real app, this would send data to a backend for user creation
            // For this demo, we'll just simulate success.
            alert('Registration successful! You can now log in with your credentials.');
            // Optionally, automatically log in the user after registration
            // const newUser = { name, email, type: 'student', graduationYear, currentCompany, profilePicture };
            // login(newUser);
            window.location.href = 'login.html';
        }
    }

    // Update Profile form logic
    if (updateProfileForm) {
        if (!isLoggedIn || !currentUser) {
            alert('Please log in to update your profile.');
            window.location.href = 'login.html';
            return;
        }

        // Pre-fill form with current user data
        document.getElementById('update-name').value = currentUser.name;
        document.getElementById('update-email').value = currentUser.email;
        document.getElementById('update-graduation-year').value = currentUser.graduationYear || '';
        document.getElementById('update-current-company').value = currentUser.currentCompany || '';
        document.getElementById('profile-img-preview').src = currentUser.profilePicture || defaultProfilePic;


        updateProfileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('update-name').value;
            const newGraduationYear = document.getElementById('update-graduation-year').value;
            const newCurrentCompany = document.getElementById('update-current-company').value;
            const newProfilePictureInput = document.getElementById('update-profile-picture');
            let newProfilePicture = currentUser.profilePicture;

            // Basic validation
            if (newName === '' || newGraduationYear === '') {
                alert('Full Name and Graduation Year are required.');
                return;
            }

            if (newProfilePictureInput && newProfilePictureInput.files && newProfilePictureInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    newProfilePicture = e.target.result;
                    finalizeProfileUpdate(newName, newGraduationYear, newCurrentCompany, newProfilePicture);
                };
                reader.readAsDataURL(newProfilePictureInput.files[0]);
            } else {
                finalizeProfileUpdate(newName, newGraduationYear, newCurrentCompany, newProfilePicture);
            }
        });

        function finalizeProfileUpdate(newName, newGraduationYear, newCurrentCompany, newProfilePicture) {
            currentUser.name = newName;
            currentUser.graduationYear = newGraduationYear;
            currentUser.currentCompany = newCurrentCompany;
            currentUser.profilePicture = newProfilePicture;

            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            document.getElementById('profile-img-preview').src = newProfilePicture; // Update preview
            alert('Profile updated successfully!');
        }
    }
});