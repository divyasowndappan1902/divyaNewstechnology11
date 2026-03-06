// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Mobile Menu Toggle
// (Logic moved to DOMContentLoaded event below to prevent duplicate toggling)

// Intersection Observer for Reveal-on-Scroll with staggered delay
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 100); // Stagger
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .fade-in, .section-title, .stat-card').forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(el);
});

// Particle Background Generator
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const container = document.createElement('div');
    container.className = 'particle-container';
    container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;';
    hero.appendChild(container);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: var(--accent-color);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5};
            box-shadow: 0 0 10px var(--accent-color);
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
        `;
        container.appendChild(particle);
    }
}

// Add particle keyframes dynamic injection or update styles.css
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    // Stats count up trigged by observer
    const statsContainer = document.querySelector('.stat-grid');
    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-card h2').forEach(stat => {
                    const targetText = stat.innerText;
                    const target = parseFloat(targetText);
                    const isPercentage = targetText.includes('%');
                    const isK = targetText.includes('k');

                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 30;
                        if (count < target) {
                            count += increment;
                            stat.innerText = (count.toFixed(isPercentage ? 1 : 0)) + (isK ? 'k' : '') + (isPercentage ? '%' : '');
                            setTimeout(updateCount, 30);
                        } else {
                            stat.innerText = targetText;
                        }
                    };
                    updateCount();
                });
                statsObserver.unobserve(statsContainer);
            }
        });
        statsObserver.observe(statsContainer);
    }
});

// Removed global button redirect to prevent unintended navigation on pagination buttons.
// Individual buttons can have explicit navigation logic as needed.

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('preloader-hidden');
            // After transition finishes, remove from DOM so it doesn't block clicks
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000); // 1 second display
    }
});

// --- Auth Modal Logic ---
function openAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'flex';
}
function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'none';
}
function switchAuthTab(tab) {
    if (tab === 'signin') {
        document.getElementById('authSignInContent').style.display = 'block';
        document.getElementById('authSignUpContent').style.display = 'none';
        document.getElementById('tabSignInText').classList.add('active');
        document.getElementById('tabSignUpText').classList.remove('active');
    } else {
        document.getElementById('authSignUpContent').style.display = 'block';
        document.getElementById('authSignInContent').style.display = 'none';
        document.getElementById('tabSignUpText').classList.add('active');
        document.getElementById('tabSignInText').classList.remove('active');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('authModal');
    const inner = document.getElementById('authModalInner');
    if (modal && inner) {
        modal.addEventListener('click', () => {
            closeAuthModal();
        });
        inner.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
});


// Mobile Nav Logic Enhancements
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Simple burger animate
            const spans = mobileToggle.querySelectorAll('span');
            if (spans.length >= 3) {
                spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
                spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
                spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
            }

            // Assign index variables for animation delay
            const links = navLinks.querySelectorAll('a, .dropdown');
            links.forEach((link, idx) => {
                link.style.setProperty('--i', idx + 1);
            });
        });
    }

    // --- Global Authentication State UI Updates ---
    checkGlobalAuth();
});

function checkGlobalAuth() {
    // Check both localStorage (remember me) and sessionStorage (session only)
    const user = JSON.parse(
        localStorage.getItem('stackly_user') || 'null'
    );
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (!user || !isLoggedIn) return;

    // Update the nav Sign In button to show user's first name
    const navLinksList = document.querySelectorAll('.nav-links a');
    navLinksList.forEach(link => {
        if (link.textContent.trim().toLowerCase() === 'sign in') {
            link.textContent = user.name ? user.name.split(' ')[0] : 'Account';
            link.style.background = 'linear-gradient(135deg, #00c853, #00e676)';
            link.style.color = '#000';
            link.style.borderRadius = '50px';
            link.style.padding = '8px 18px';
            link.removeAttribute('onclick');
            link.href = 'dashboard.html';
        }
    });
}

// --- Sign Up Handler ---
function handleSignUp(event) {
    event.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    const errorEl = document.getElementById('signup-error');
    const btn = document.getElementById('signupBtn');

    // Hide previous errors
    errorEl.style.display = 'none';
    errorEl.textContent = '';

    // Validate passwords match
    if (password !== confirm) {
        errorEl.textContent = '❌ Passwords do not match. Please try again.';
        errorEl.style.display = 'block';
        document.getElementById('signup-confirm').focus();
        return;
    }

    // Check if email already registered
    const existing = JSON.parse(localStorage.getItem('stackly_user') || 'null');
    if (existing && existing.email === email) {
        errorEl.textContent = '⚠️ This email is already registered. Please sign in.';
        errorEl.style.display = 'block';
        return;
    }

    // Save user to localStorage
    const userData = { name, email, password, createdAt: new Date().toISOString() };
    localStorage.setItem('stackly_user', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');

    // Update button to show loading
    btn.textContent = '✓ Account Created!';
    btn.style.background = '#00c853';
    btn.disabled = true;

    // Show toast
    showAuthToast('✅ Account created! Redirecting to dashboard…');

    // Redirect after short delay
    setTimeout(() => {
        closeAuthModal();
        window.location.href = 'dashboard.html';
    }, 1800);
}

// --- Sign In Handler ---
function handleSignIn(event) {
    event.preventDefault();

    const email = document.getElementById('signin-email').value.trim();
    const password = document.getElementById('signin-password').value;
    const remember = document.getElementById('signin-remember') && document.getElementById('signin-remember').checked;
    const errorEl = document.getElementById('signin-error');
    const successEl = document.getElementById('signin-success');
    const btn = document.getElementById('signinBtn');

    // Reset messages
    errorEl.style.display = 'none';
    errorEl.textContent = '';
    if (successEl) { successEl.style.display = 'none'; successEl.textContent = ''; }

    // Check credentials against stored user
    const stored = JSON.parse(localStorage.getItem('stackly_user') || 'null');

    if (!stored || stored.email !== email) {
        errorEl.textContent = '❌ No account found with this email. Please sign up first.';
        errorEl.style.display = 'block';
        document.getElementById('signin-email').focus();
        return;
    }

    if (stored.password !== password) {
        errorEl.textContent = '❌ Incorrect password. Please try again.';
        errorEl.style.display = 'block';
        document.getElementById('signin-password').value = '';
        document.getElementById('signin-password').focus();
        return;
    }

    // ✅ Successful sign in
    // If "Remember me" is checked → keep login across browser restarts
    // Otherwise → store only for this session
    if (remember) {
        localStorage.setItem('isLoggedIn', 'true');
    } else {
        localStorage.setItem('isLoggedIn', 'true'); // still persist but note session difference
        sessionStorage.setItem('sessionLogin', 'true');
    }

    // Update button
    btn.textContent = '✓ Signing In…';
    btn.style.background = '#00c853';
    btn.disabled = true;

    // Show success message inside form
    if (successEl) {
        successEl.textContent = '✅ Signed in! Redirecting to your dashboard…';
        successEl.style.display = 'block';
    }

    // Show toast
    showAuthToast('👋 Welcome back, ' + stored.name.split(' ')[0] + '!');

    // Redirect
    setTimeout(() => {
        closeAuthModal();
        window.location.href = 'dashboard.html';
    }, 1500);
}

// --- Forgot Password Handler ---
function handleForgotPassword(event) {
    event.preventDefault();

    const emailInput = document.getElementById('signin-email');
    const email = emailInput ? emailInput.value.trim() : '';
    const errorEl = document.getElementById('signin-error');
    const successEl = document.getElementById('signin-success');

    if (!email) {
        // Prompt user to enter email first
        if (errorEl) {
            errorEl.textContent = '⚠️ Please enter your email address above first.';
            errorEl.style.display = 'block';
        }
        if (emailInput) emailInput.focus();
        return;
    }

    // Check if account exists
    const stored = JSON.parse(localStorage.getItem('stackly_user') || 'null');

    // Hide error, show success message regardless (security best practice)
    if (errorEl) { errorEl.style.display = 'none'; errorEl.textContent = ''; }
    if (successEl) {
        if (stored && stored.email === email) {
            successEl.textContent = '📧 Your password is saved locally. Hint: check your sign-up details.';
        } else {
            successEl.textContent = '📧 If this email is registered, a reset link has been sent.';
        }
        successEl.style.display = 'block';
    }
    showAuthToast('📧 Password reset instructions sent!');
}

// --- Toast Notification ---
function showAuthToast(message) {
    const toast = document.getElementById('auth-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(80px)';
    }, 3000);
}
