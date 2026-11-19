/* ===== script.js ===== */
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ===== MOBILE NAVIGATION TOGGLE =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
    
    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });
  }

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');
  
  function updateActiveLink() {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // initial call

  // ===== PROJECT SECTION INTERACTIVITY (LOAD MORE) =====
  const projectGrid = document.getElementById('projectGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  
  // Extra projects (replace with your own information)
  const extraProjects = [
    {
      icon: 'fa-chart-line',
      title: 'Analytics Dashboard',
      description: 'Vue.js, D3.js. Real-time data visualization for business metrics.',
      link: '#'
    },
    {
      icon: 'fa-robot',
      title: 'AI Chatbot',
      description: 'Python, TensorFlow. Customer support bot with NLP.',
      link: '#'
    },
    {
      icon: 'fa-globe',
      title: 'Travel Blog',
      description: 'Next.js, Sanity. Content-rich travel platform with CMS.',
      link: '#'
    }
  ];
  
  let extraLoaded = false;
  
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      if (!extraLoaded && projectGrid) {
        extraProjects.forEach(project => {
          const card = document.createElement('div');
          card.className = 'project-card';
          card.innerHTML = `
            <div class="project-img"><i class="fas ${project.icon}"></i></div>
            <div class="project-info">
              <h3>${project.title}</h3>
              <p>${project.description}</p>
              <a href="${project.link}" class="project-link">Live Demo <i class="fas fa-arrow-right"></i></a>
            </div>
          `;
          projectGrid.appendChild(card);
        });
        extraLoaded = true;
        loadMoreBtn.innerHTML = '<i class="fas fa-check-circle"></i> All projects loaded';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.7';
        loadMoreBtn.style.cursor = 'default';
      }
    });
  }

  // ===== CONTACT FORM VALIDATION & FEEDBACK =====
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      if (!name || !email || !message) {
        formFeedback.textContent = 'Please fill in all fields.';
        formFeedback.style.color = '#d64545';
        return;
      }
      
      if (!email.includes('@') || !email.includes('.')) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.style.color = '#d64545';
        return;
      }
      
      // Simulate successful submission
      formFeedback.textContent = `Thanks, ${name}! Your message has been sent (demo).`;
      formFeedback.style.color = '#2e8b57';
      contactForm.reset();
      
      // Clear feedback after 5 seconds
      setTimeout(() => {
        formFeedback.textContent = '';
      }, 5000);
    });
  }

  // ===== NEWSLETTER FORM (FOOTER) =====
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');
  
  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput.value.trim();
      
      if (!email || !email.includes('@') || !email.includes('.')) {
        newsletterFeedback.textContent = 'Please enter a valid email.';
        newsletterFeedback.style.color = '#d64545';
        return;
      }
      
      newsletterFeedback.textContent = 'Subscribed! (demo)';
      newsletterFeedback.style.color = '#4caf7a';
      emailInput.value = '';
      
      setTimeout(() => {
        newsletterFeedback.textContent = '';
      }, 4000);
    });
  }

  // ===== RESUME BUTTON (DEMO ALERT) =====
  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('This would download your resume. Replace this with a real link or file.');
    });
  }

  // ===== SMOOTH SCROLLING FOR ANCHOR LINKS (already via CSS, but ensure fallback) =====
  // Not strictly necessary since html has scroll-behavior: smooth, but we can add for older browsers.
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});