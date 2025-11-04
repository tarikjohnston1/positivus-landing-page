// Accordion functionality for Process section
document.addEventListener('DOMContentLoaded', function() {
  // Process accordion
  const processSteps = document.querySelectorAll('.process-step');
  
  processSteps.forEach(step => {
    const header = step.querySelector('.step-header');
    const toggleBtn = step.querySelector('.toggle-btn');
    
    header.addEventListener('click', () => {
      // Close all other steps
      processSteps.forEach(otherStep => {
        if (otherStep !== step && otherStep.classList.contains('active')) {
          otherStep.classList.remove('active');
          const otherToggleBtn = otherStep.querySelector('.toggle-btn');
          if (otherToggleBtn) {
            const minusIcon = otherToggleBtn.querySelector('.icon-minus');
            const plusIcon = otherToggleBtn.querySelector('.icon-plus');
            if (minusIcon) minusIcon.style.display = 'none';
            if (plusIcon) plusIcon.style.display = 'block';
          }
        }
      });
      
      // Toggle current step
      step.classList.toggle('active');
      
      // Update button icon
      const minusIcon = toggleBtn.querySelector('.icon-minus');
      const plusIcon = toggleBtn.querySelector('.icon-plus');
      
      if (step.classList.contains('active')) {
        if (minusIcon) minusIcon.style.display = 'block';
        if (plusIcon) plusIcon.style.display = 'none';
      } else {
        if (minusIcon) minusIcon.style.display = 'none';
        if (plusIcon) plusIcon.style.display = 'block';
      }
    });
  });

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') {
        e.preventDefault();
        return;
      }
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Form validation
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = this.querySelector('input[type="email"]');
      const message = this.querySelector('textarea');
      
      let isValid = true;
      let errorMessage = '';
      
      // Email validation
      if (!email.value.trim()) {
        isValid = false;
        errorMessage += 'Email is required.\n';
      } else if (!isValidEmail(email.value)) {
        isValid = false;
        errorMessage += 'Please enter a valid email address.\n';
      }
      
      // Message validation
      if (!message.value.trim()) {
        isValid = false;
        errorMessage += 'Message is required.\n';
      }
      
      if (isValid) {
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
      } else {
        alert(errorMessage);
      }
    });
  }

  // Email validation helper
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Newsletter form validation
  const newsletterForm = document.querySelector('.newsletter');
  
  if (newsletterForm) {
    const newsletterBtn = newsletterForm.querySelector('.btn-tertiary');
    
    if (newsletterBtn) {
      newsletterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (!emailInput.value.trim()) {
          alert('Please enter your email address.');
        } else if (!isValidEmail(emailInput.value)) {
          alert('Please enter a valid email address.');
        } else {
          alert('Thank you for subscribing to our newsletter!');
          emailInput.value = '';
        }
      });
    }
  }

  // Add animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe sections for animation
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Add hover effects to cards
  const cards = document.querySelectorAll('.service-card, .team-card, .process-step');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.3s ease';
    });
  });

  // Mobile menu toggle (for future implementation)
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      const navLinks = document.querySelector('.nav-links');
      navLinks.classList.toggle('active');
    });
  }

  // Radio button styling
  const radioOptions = document.querySelectorAll('.radio-option');
  
  radioOptions.forEach(option => {
    option.addEventListener('click', function() {
      radioOptions.forEach(opt => opt.classList.remove('checked'));
      this.classList.add('checked');
    });
  });
});

// Add a scroll progress indicator
window.addEventListener('scroll', function() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  
  // You can use this to create a progress bar if needed
  // document.getElementById('progress-bar').style.width = scrollPercentage + '%';
});

// Lazy loading for images (when images are added)
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });

  // Observe all images with data-src attribute
  const lazyImages = document.querySelectorAll('img[data-src]');
  lazyImages.forEach(img => imageObserver.observe(img));
}

