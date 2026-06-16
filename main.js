/* ============================================
   LearnUpNepal - Main JavaScript
   Common functionality for all pages
   ============================================ */

// Global variables
let threeSceneManager = null;
let loadingScreen = null;
let scenePointerControlInitialized = false;
let analyticsData = [];
let currentTheme = 'dark-mode';

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.scrollBehavior = 'smooth';
  initializeLoadingScreen();

  // Initialize page-specific features
  const page = getCurrentPage();

  setTimeout(() => {
    hideLoadingScreen();
    initializePageScripts(page);
  }, 1000);
});

function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('login.html')) return 'login';
  if (path.includes('register.html')) return 'register';
  if (path.includes('courses.html')) return 'courses';
  if (path.includes('about.html')) return 'about';
  if (path.includes('pricing.html')) return 'pricing';
  if (path.includes('contact.html')) return 'contact';
  if (path.includes('dashboard.html')) return 'dashboard';
  return 'home';
}

function initializeLoadingScreen() {
  loadingScreen = document.querySelector('.loading-screen');
  if (loadingScreen) {
    loadingScreen.style.display = 'flex';
    loadingScreen.style.opacity = '1';
  }
}

function hideLoadingScreen() {
  if (loadingScreen) {
    loadingScreen.style.transition = 'opacity 0.5s ease-out';
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 500);
  }
}

function initializePageScripts(page) {
  // Initialize hamburger menu
  initializeHamburgerMenu();

  // Initialize theme toggle
  initializeThemeToggle();

  // Initialize logo fallback
  handleLogoFallback();

  // Initialize scene interaction once per session
  initializeScenePointerControls();

  // Initialize page sparkle effects and moving foreground layers
  initializePageSparkleTrails();

  // Initialize Three.js scene
  const canvasContainer = document.querySelector('.hero-canvas, .page-canvas, .auth-canvas');
  if (canvasContainer) {
    initializeThreeScene(page, canvasContainer);
  }

  // Initialize page-specific functionality
  switch (page) {
    case 'home':
      initializeHomePage();
      break;
    case 'courses':
      initializeCoursesPage();
      break;
    case 'about':
      initializeAboutPage();
      break;
    case 'pricing':
      initializePricingPage();
      break;
    case 'contact':
      initializeContactPage();
      break;
    case 'login':
      initializeLoginPage();
      break;
    case 'register':
      initializeRegisterPage();
      break;
    case 'dashboard':
      initializeDashboardPage();
      break;
  }

  // Highlight the current page in the navigation
  activateCurrentNavLink();

  // Apply scroll-based nav styling and smooth page interactions
  initializeScrollNav();

  // Initialize scroll reveal animations for page sections
  initializeScrollAnimations();

  // Initialize form accessibility enhancements
  initializeFormAccessibility();

  // Track page view
  trackAnalytics('page_view', { page: getCurrentPage() });

  // Inject shared footer for pages that do not include one
  injectFooter();

  // Initialize pricing modal (if present)
  initializePricingModal();

  // Initialize statistics counters
  initializeStatisticsCounters();
}

// ============================================
// PRICING MODAL HANDLERS
// ============================================
function initializePricingModal() {
  const modal = document.getElementById('pricing-modal');
  if (!modal) return;

  const openBtns = Array.from(document.querySelectorAll('#open-pricing, #open-pricing-hero'));
  const closeEls = modal.querySelectorAll('[data-close]');
  const planLinks = modal.querySelectorAll('.modal-cta');

  function openModal(e) {
    if (e) e.preventDefault();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openBtns.forEach((button) => button.addEventListener('click', openModal));

  planLinks.forEach((link) => {
    link.addEventListener('click', () => {
      trackPlanAction(link.dataset.plan || 'unknown');
    });
  });

  closeEls.forEach((el) => el.addEventListener('click', closeModal));

  // Close on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Close when clicking backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) closeModal();
  });
}

function trackPlanAction(plan) {
  const event = {
    event: 'pricing_cta_click',
    plan: plan,
    timestamp: new Date().toISOString(),
    page: window.location.pathname,
  };
  console.log('Pricing CTA:', event);
  const interactions = JSON.parse(localStorage.getItem('planInteractions') || '[]');
  interactions.push(event);
  localStorage.setItem('planInteractions', JSON.stringify(interactions));
}

function activateCurrentNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initializeScrollNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const toggleScrolled = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });
}

function initializeScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const elements = Array.from(document.querySelectorAll(
    'main section, .hero-content, .hero-copy, .section .container > *, .course-grid > *, .feature-grid > *, .course-highlight-grid > *, .stats-grid > *, .instructor-grid > *, .faq-grid > *, .footer-section, .premium-grid > *, .page-card, .page-hero .container > *'
  ))
    .filter((element) => !element.closest('nav'))
    .filter((element) => !element.closest('.loading-screen'));

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -12% 0px',
  });

  elements.forEach((element, index) => {
    element.classList.add('scroll-reveal');
    if (!element.style.transitionDelay) {
      element.style.transitionDelay = `${Math.min(0.2 + index * 0.03, 0.4)}s`;
    }
    observer.observe(element);
  });
}

function initializeFormAccessibility() {
  const formInputs = document.querySelectorAll('input, textarea, select');
  formInputs.forEach((input) => {
    input.addEventListener('focus', () => {
      input.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.3)';
    });
    input.addEventListener('blur', () => {
      input.style.boxShadow = '';
    });
  });
}

function initializeThemeToggle() {
  const savedTheme = localStorage.getItem('theme') || 'dark-mode';
  currentTheme = savedTheme;
  document.documentElement.classList.add(currentTheme);

  let themeToggle = document.querySelector('.theme-toggle');
  const navAuth = document.querySelector('.nav-auth');
  const nav = document.querySelector('nav');

  // if (!themeToggle) {
  //   if (navAuth) {
  //     themeToggle = document.createElement('button');
  //     themeToggle.className = `theme-toggle ${currentTheme}`;
  //     themeToggle.type = 'button';
  //     themeToggle.title = 'Toggle dark/light mode';
  //     navAuth.insertBefore(themeToggle, navAuth.firstChild);
  //   } else if (nav) {
  //     const authWrapper = document.createElement('div');
  //     authWrapper.className = 'nav-auth';
  //     themeToggle = document.createElement('button');
  //     themeToggle.className = `theme-toggle ${currentTheme}`;
  //     themeToggle.type = 'button';
  //     themeToggle.title = 'Toggle dark/light mode';
  //     authWrapper.appendChild(themeToggle);
  //     nav.appendChild(authWrapper);
  //   }
  // }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    themeToggle.classList.remove('dark-mode', 'light-mode');
    themeToggle.classList.add(currentTheme);
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const previousTheme = currentTheme;
  currentTheme = currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
  html.classList.remove('dark-mode', 'light-mode');
  html.classList.add(currentTheme);
  localStorage.setItem('theme', currentTheme);

  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.classList.remove('dark-mode', 'light-mode');
    themeToggle.classList.add(currentTheme);
  }

  trackAnalytics('theme_toggle', { from: previousTheme, to: currentTheme });
}

function trackAnalytics(eventName, eventData = {}) {
  const event = {
    event: eventName,
    data: eventData,
    timestamp: new Date().toISOString(),
    page: window.location.pathname,
    userAgent: navigator.userAgent.substring(0, 50),
  };
  analyticsData.push(event);
  localStorage.setItem('analytics', JSON.stringify(analyticsData.slice(-100)));
}

function injectFooter() {
  if (document.querySelector('footer')) return;

  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="footer-container">
      <div class="footer-section">
        <div class="footer-logo">
          <img src="assets/logo.jpeg" alt="LearnUpNepal" onerror="this.style.display='none'">
          <span>LearnUpNepal</span>
        </div>
        <p>Online learning for students in Nepal with practical support for school and beginner skill courses.</p>
        <div class="social-links">
          <a href="#" title="Facebook">f</a>
          <a href="#" title="Twitter">𝕏</a>
          <a href="#" title="LinkedIn">in</a>
          <a href="#" title="Instagram">📷</a>
        </div>
      </div>
      <div class="footer-section">
        <h3>Explore</h3>
        <a href="index.html">Home</a><br>
        <a href="courses.html">Courses</a><br>
        <a href="about.html">About</a><br>
        <a href="pricing.html">Pricing</a>
      </div>
      <div class="footer-section">
        <h3>Support</h3>
        <a href="contact.html">Contact</a><br>
        <a href="#">Help Center</a><br>
        <a href="#">FAQ</a><br>
        <a href="#">Privacy Policy</a>
      </div>
      <div class="footer-section">
        <h3>Legal</h3>
        <a href="#">Terms of Service</a><br>
        <a href="#">Privacy Policy</a><br>
        <a href="#">Cookie Policy</a><br>
        <a href="#">Refund Policy</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 LearnUpNepal. All rights reserved.</p>
    </div>
  `;

  document.body.appendChild(footer);
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// ============================================
// HAMBURGER MENU
// ============================================

function initializeHamburgerMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) return;

  hamburger.setAttribute('role', 'button');
  hamburger.setAttribute('aria-label', 'Toggle navigation menu');
  hamburger.setAttribute('tabindex', '0');
  hamburger.setAttribute('aria-expanded', 'false');

  const toggleMenu = () => {
    const open = navLinks.classList.toggle('active');
    hamburger.style.transform = open ? 'rotate(90deg)' : 'rotate(0)';
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  hamburger.addEventListener('click', toggleMenu);
  hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
    }
  });

  // Close menu when link is clicked or user clicks outside it
  const links = navLinks.querySelectorAll('a');
  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.style.transform = 'rotate(0)';
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('active');
      hamburger.style.transform = 'rotate(0)';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// ============================================
// LOGO FALLBACK
// ============================================

function handleLogoFallback() {
  const logoImages = document.querySelectorAll('img[src*="logo"]');

  logoImages.forEach((img) => {
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      const text = document.createElement('span');
      text.textContent = 'LearnUpNepal';
      text.style.cssText = `
        display: inline-block;
        font-weight: bold;
        color: #d4af37;
        font-size: 1.2rem;
      `;
      parent.replaceChild(text, img);
    });

    if (!img.src) {
      const parent = img.parentElement;
      const text = document.createElement('span');
      text.textContent = 'LearnUpNepal';
      text.style.cssText = `
        display: inline-block;
        font-weight: bold;
        color: #d4af37;
        font-size: 1.2rem;
      `;
      parent.replaceChild(text, img);
    }
  });
}

function initializeScenePointerControls() {
  if (scenePointerControlInitialized) return;
  scenePointerControlInitialized = true;

  window.addEventListener('pointermove', (event) => {
    if (threeSceneManager && typeof threeSceneManager.onPointerMove === 'function') {
      threeSceneManager.onPointerMove(event);
    }
  });

  window.addEventListener('scroll', () => {
    if (threeSceneManager && typeof threeSceneManager.onScroll === 'function') {
      threeSceneManager.onScroll(window.scrollY / window.innerHeight);
    }
  }, { passive: true });
}

function initializePageSparkleTrails() {
  if (document.querySelector('.sparkle-trail-layer')) return;

  const sparkleLayer = document.createElement('div');
  sparkleLayer.className = 'sparkle-trail-layer';
  document.body.appendChild(sparkleLayer);

  for (let i = 0; i < 20; i++) {
    setTimeout(() => createPageSparkle(sparkleLayer), i * 220);
  }

  setInterval(() => {
    createPageSparkle(sparkleLayer);
  }, 1400);
}

function createPageSparkle(layer) {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle-dot';

  const startX = Math.random() * 100;
  const startY = Math.random() * 100;
  const driftX = (Math.random() - 0.5) * 30;
  const driftY = (Math.random() - 0.5) * 24;
  const duration = 3.2 + Math.random() * 1.2;

  sparkle.style.left = `${startX}vw`;
  sparkle.style.top = `${startY}vh`;
  sparkle.style.setProperty('--sparkle-drift-x', `${driftX}vw`);
  sparkle.style.setProperty('--sparkle-drift-y', `${driftY}vh`);
  sparkle.style.animationDuration = `${duration}s, 1.4s`;

  layer.appendChild(sparkle);
  setTimeout(() => {
    sparkle.remove();
  }, duration * 1000 + 300);
}

// ============================================
// THREE.JS INITIALIZATION
// ============================================

function initializeThreeScene(page, container) {
  try {
    if (!window.THREE) {
      console.error('Three.js not loaded');
      return;
    }

    // Create canvas container if needed
    if (!container) {
      container = document.createElement('div');
      container.className = 'page-canvas';
      document.body.insertBefore(container, document.body.firstChild);
    }

    threeSceneManager = new ThreeSceneManager(container);

    // Create appropriate scene based on page
    switch (page) {
      case 'home':
        threeSceneManager.createHomeScene();
        break;
      case 'courses':
        threeSceneManager.createCoursesScene();
        break;
      case 'about':
        threeSceneManager.createAboutScene();
        break;
      case 'pricing':
        threeSceneManager.createPricingScene();
        break;
      case 'contact':
        threeSceneManager.createContactScene();
        break;
      case 'login':
      case 'register':
        threeSceneManager.createAuthScene();
        break;
      case 'dashboard':
        threeSceneManager.createDashboardScene();
        break;
    }

    console.log(`Three.js scene initialized for ${page} page`);
  } catch (error) {
    console.error('Error initializing Three.js scene:', error);
  }
}

// ============================================
// PAGE INITIALIZATION FUNCTIONS
// ============================================

function initializeHomePage() {
  // Add scroll animations
  observeElements('.card, .course-card, .testimonial-card, .pricing-comparison-grid .comparison-row');
}

function initializeCoursesPage() {
  const searchButton = document.querySelector('.search-button');
  const searchInput = document.querySelector('.search-input');

  if (searchButton) {
    searchButton.addEventListener('click', searchCourses);
  }

  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') searchCourses();
    });
  }

  // Filter course cards
  const filterButtons = document.querySelectorAll('[data-filter]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterCourseCards(filter);
      filterButtons.forEach((button) => button.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  if (!document.body.classList.contains('courses-page')) {
    observeElements('.course-card');
}
}

function initializeAboutPage() {
  observeElements('.stat-card, .testimonial-card');
  initializeStatisticsCounters();
}

function initializePricingPage() {
  observeElements('.pricing-card');
}

function initializeContactPage() {
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }
}

function initializeLoginPage() {
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginForm);
  }
}

function initializeRegisterPage() {
  const registerForm = document.querySelector('.register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegisterForm);
  }
}

function initializeDashboardPage() {
  animateDashboardStats();
  loadUserDashboard();

  // Sidebar menu active state
  const sidebarLinks = document.querySelectorAll('.dashboard-sidebar-menu a');
  sidebarLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      sidebarLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Set first link as active by default
  if (sidebarLinks.length > 0) {
    sidebarLinks[0].classList.add('active');
  }
}

// ============================================
// FORM HANDLING
// ============================================

function handleLoginForm(e) {
  e.preventDefault();

  const form = e.target;
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value.trim();
  const errorDiv = form.querySelector('.error-message') || document.createElement('div');

  // Validation
  if (!email) {
    showError(form, 'Email is required');
    trackAnalytics('form_error', { form: 'login', error: 'email_required' });
    return;
  }

  if (!validateEmail(email)) {
    showError(form, 'Please enter a valid email');
    trackAnalytics('form_error', { form: 'login', error: 'invalid_email' });
    return;
  }

  if (password.length < 6) {
    showError(form, 'Password must be at least 6 characters');
    trackAnalytics('form_error', { form: 'login', error: 'password_too_short' });
    return;
  }

  // Simulate login
  const button = form.querySelector('button');
  const originalText = button.textContent;
  button.textContent = 'Logging in...';
  button.disabled = true;

  setTimeout(() => {
    // Store user session
    localStorage.setItem('user', JSON.stringify({
      email: email,
      loginTime: new Date().toISOString()
    }));

    showSuccess(form, 'Login successful! Redirecting...');
    trackAnalytics('user_login', { email: email.split('@')[0] + '@...' });

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  }, 1000);
}

function handleRegisterForm(e) {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector('input[name="name"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[name="password"]').value.trim();
  const confirmPassword = form.querySelector('input[name="confirmPassword"]').value.trim();
  const terms = form.querySelector('input[name="terms"]').checked;

  // Validation
  if (!name) {
    showError(form, 'Name is required');
    return;
  }

  if (!email) {
    showError(form, 'Email is required');
    return;
  }

  if (!validateEmail(email)) {
    showError(form, 'Please enter a valid email');
    return;
  }

  if (password.length < 6) {
    showError(form, 'Password must be at least 6 characters');
    return;
  }

  if (password !== confirmPassword) {
    showError(form, 'Passwords do not match');
    return;
  }

  if (!terms) {
    showError(form, 'You must agree to the terms and conditions');
    return;
  }

  // Simulate registration
  const button = form.querySelector('button');
  const originalText = button.textContent;
  button.textContent = 'Creating account...';
  button.disabled = true;

  setTimeout(() => {
    // Store user data
    localStorage.setItem('user', JSON.stringify({
      name: name,
      email: email,
      registrationTime: new Date().toISOString()
    }));

    showSuccess(form, 'Registration successful! Redirecting to login...');

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  }, 1000);
}

function handleContactForm(e) {
  e.preventDefault();

  const form = e.target;

  const name = form.querySelector('input[name="name"]').value.trim();
  const phone = form.querySelector('input[name="phone"]').value.trim();
  const subject = form.querySelector('input[name="subject"]').value.trim();
  const category = form.querySelector('select[name="category"]').value;
  const message = form.querySelector('textarea[name="message"]').value.trim();

  if (!name) {
    showError(form, 'Name is required');
    return;
  }

  if (!phone) {
    showError(form, 'Phone number is required');
    return;
  }

  if (!subject) {
    showError(form, 'Subject is required');
    return;
  }

  if (!category) {
    showError(form, 'Please select a category');
    return;
  }

  if (message.length < 5) {
    showError(form, 'Please enter a message');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Opening WhatsApp...';

  const whatsappMessage =
    `📚 LearnUpNepal Contact Form

👤 Full Name: ${name}
📱 Phone: ${phone}
📌 Subject: ${subject}
📂 Category: ${category}

💬 Message:
${message}`;

  const phoneNumber = "9779767345947";

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, '_blank');

  showSuccess(form, 'WhatsApp opened successfully.');

  form.reset();

  button.disabled = false;
  button.textContent = 'Send Message';
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(form, message) {
  let errorDiv = form.querySelector('.error-message');
  if (!errorDiv) {
    errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.animation = 'slideDown 0.4s ease-out';
    form.insertBefore(errorDiv, form.firstChild);
  }
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';

  // Auto-hide error message after 5 seconds
  setTimeout(() => {
    errorDiv.style.animation = 'slideUp 0.4s ease-out';
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 400);
  }, 5000);
}

function showSuccess(form, message) {
  let successDiv = form.querySelector('.success-message');
  if (!successDiv) {
    successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.animation = 'slideDown 0.4s ease-out';
    form.insertBefore(successDiv, form.firstChild);
  }
  successDiv.textContent = message;
  successDiv.style.display = 'block';

  // Hide error messages
  const errorDivs = form.querySelectorAll('.error-message');
  errorDivs.forEach((div) => (div.style.display = 'none'));

  // Auto-hide success message after 4 seconds
  setTimeout(() => {
    successDiv.style.animation = 'slideUp 0.4s ease-out';
    setTimeout(() => {
      successDiv.style.display = 'none';
    }, 400);
  }, 4000);
}

// ============================================
// COURSES PAGE FUNCTIONS
// ============================================

function searchCourses() {
  const searchInput = document.querySelector('.search-input');
  const query = searchInput.value.toLowerCase().trim();

  const courseCards = document.querySelectorAll('.course-card');
  courseCards.forEach((card) => {
    const title = card.querySelector('.course-title').textContent.toLowerCase();
    const description = card.querySelector('.course-description').textContent.toLowerCase();

    if (title.includes(query) || description.includes(query) || query === '') {
      card.style.display = 'block';
      setTimeout(() => {
        card.style.opacity = '1';
      }, 10);
    } else {
      card.style.opacity = '0';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

function filterCourseCards(filter) {
  const courseCards = document.querySelectorAll('.course-card');

  courseCards.forEach((card) => {
    if (filter === 'all' || card.dataset.category === filter) {
      card.style.display = 'block';
      setTimeout(() => {
        card.style.opacity = '1';
      }, 10);
    } else {
      card.style.opacity = '0';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });

  trackAnalytics('course_filter', { filter: filter });
}

// ============================================
// DASHBOARD FUNCTIONS
// ============================================

function animateDashboardStats() {
  const statValues = document.querySelectorAll('.stat-value');

  statValues.forEach((element) => {
    const finalValue = parseInt(element.textContent);
    animateValue(element, 0, finalValue, 1500);
  });
}

function animateValue(element, start, end, duration) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;

  const interval = setInterval(() => {
    current += increment;
    if (current >= end) {
      element.textContent = end;
      clearInterval(interval);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

function loadUserDashboard() {
  const user = JSON.parse(localStorage.getItem('user')) || {};

  if (user.name) {
    const welcomeText = document.querySelector('.dashboard-title');
    if (welcomeText) {
      welcomeText.textContent = `Welcome, ${user.name}!`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const teacherForm = document.querySelector('.teacher-form');

  if (teacherForm) {
    teacherForm.addEventListener('submit', handleTeacherForm);
  }
});

function handleTeacherForm(e) {
  e.preventDefault();

  const form = e.target;

  const name = form.querySelector('#teacherName').value.trim();
  const subject = form.querySelector('#teacherSubject').value;
  const experience = form.querySelector('#experience').value.trim();
  const contact = form.querySelector('#contactInfo').value.trim();

  // Validation
  if (!name) return showError(form, 'Full name is required');
  if (!subject) return showError(form, 'Please select what you want to teach');
  if (!experience || experience.length < 10)
    return showError(form, 'Please write your experience (at least 10 characters)');
  if (!contact) return showError(form, 'Contact number/email is required');

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Opening WhatsApp...';

  const message = `🎓 Teacher Application - LearnUpNepal

👤 Name: ${name}
📚 Teaching: ${subject}
🧠 Experience: ${experience}
📞 Contact: ${contact}

Please review my application.`;

  const phoneNumber = "9779767345947";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, '_blank');

  showSuccess(form, 'Opening WhatsApp...');

  form.reset();

  button.disabled = false;
  button.textContent = 'Submit';
}

// ============================================
// STATISTICS COUNTER ANIMATION
// ============================================

function initializeStatisticsCounters() {
  const counters = document.querySelectorAll('[data-counter]');

  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const finalValue = parseInt(element.dataset.counter);
        animateValue(element, 0, finalValue, 1500);
        observer.unobserve(element);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function observeElements(selector) {
  const elements = document.querySelectorAll(selector);

  if (elements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  elements.forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease-out';
    observer.observe(element);
  });
}

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================

function navigateTo(page) {
  window.location.href = `${page}.html`;
}

// ============================================
// CLEANUP ON PAGE UNLOAD
// ============================================

window.addEventListener('beforeunload', () => {
  if (threeSceneManager) {
    threeSceneManager.dispose();
  }
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Log successful initialization
console.log('LearnUpNepal - Main JavaScript loaded successfully'); 