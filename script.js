document.addEventListener('DOMContentLoaded', () => {
  
  // ================= MOBILE NAVIGATION =================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ================= SCROLL REVEAL ANIMATIONS =================
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates only once
      }
    });
  }, {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // Adjust trigger zone slightly above the fold
  });

  revealElements.forEach(element => {
    revealOnScroll.observe(element);
  });

  // ================= FORM SUBMISSION TO WHATSAPP =================
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get field values
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Target WhatsApp phone number (replace with your actual agency WhatsApp number)
      const targetPhone = '5493804000000'; 
      
      // Format the WhatsApp message
      const textMessage = `Hola Industry Digital! 👋
Quiero consultar por sus servicios de marketing y diseño web.

*Mis Datos:*
• *Nombre:* ${name}
• *Teléfono:* ${phone}
• *Email:* ${email}

*Consulta:*
${message}`;

      // Encode message text for URL
      const encodedText = encodeURIComponent(textMessage);
      
      // Build WhatsApp URL (using api.whatsapp.com for broad cross-platform support)
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodedText}`;
      
      // Open in a new tab
      window.open(whatsappUrl, '_blank');
      
      // Optional: Reset form fields after redirection
      contactForm.reset();
    });
  }

  // ================= DYNAMIC VISUAL STYLES ON SCROLL =================
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '10px 0';
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
    } else {
      header.style.padding = '0';
      header.style.boxShadow = 'none';
    }
  });

});
