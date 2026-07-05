// Mobile Menu Toggle HamBurger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu when a link is clicked (better mobile UX)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


/* 
   2. IMAGE UPLOAD & PREVIEW FEATURE
   User selects an image from their device -> shown instantly
   below with a remove button. Supports click + drag-drop.*/
const fileInput = document.getElementById('fileInput');
const uploadLabel = document.getElementById('uploadLabel');
const previewArea = document.getElementById('previewArea');

// Handle file selection via click
fileInput.addEventListener('change', (e) => {
  handleFiles(e.target.files);
});

// Handle drag & drop
uploadLabel.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadLabel.classList.add('dragover');
});

uploadLabel.addEventListener('dragleave', () => {
  uploadLabel.classList.remove('dragover');
});

uploadLabel.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadLabel.classList.remove('dragover');
  handleFiles(e.dataTransfer.files);
});

function handleFiles(files) {
  [...files].forEach(file => {
    // Only accept image files
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      createPreviewCard(e.target.result, file.name);
    };
    reader.readAsDataURL(file);
  });
}

function createPreviewCard(imageSrc, fileName) {
  const card = document.createElement('div');
  card.className = 'preview-card';

  card.innerHTML = `
    <img src="${imageSrc}" alt="${fileName}">
    <button class="remove-btn" title="Remove image">&times;</button>
  `;

  // Remove button functionality
  card.querySelector('.remove-btn').addEventListener('click', () => {
    card.remove();
  });

  previewArea.appendChild(card);
}


// 3. NEWSLETTER FORM SUBMISSION (front-end only demo)
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (email) {
    formMessage.textContent = `Thanks! We'll keep ${email} updated on new drops.`;
    emailInput.value = '';

    // Clear message after a few seconds
    setTimeout(() => {
      formMessage.textContent = '';
    }, 4000);
  }
});


// 4. NAVBAR SHADOW ON SCROLL + BACK TO TOP BUTTON
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  // Navbar shadow effect
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
  }

  // Show/hide back to top button
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// 5. SCROLL REVEAL ANIMATION (simple fade-in on scroll)
const revealElements = document.querySelectorAll(
  '.collection-card, .about-image, .about-text, .gallery-grid img'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});