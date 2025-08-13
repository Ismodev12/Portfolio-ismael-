document.addEventListener("DOMContentLoaded", function() {
    const textElement = document.getElementById("animated-text");
    const words = ["Développeur Web Fullstack", "Funnel Builder",  "Développeur de sites CMS"];
    let wordIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    let speed = 100; // Ajustement de la vitesse d'écriture et suppression

    function animateText() {
        let currentWord = words[wordIndex];
        let displayedText = currentWord.substring(0, letterIndex);
        textElement.textContent = displayedText;

        if (!isDeleting) {
            if (letterIndex < currentWord.length) {
                letterIndex++;
                setTimeout(animateText, speed);
            } else {
                isDeleting = true;
                setTimeout(animateText, 1000); // Pause avant suppression
            }
        } else {
            if (letterIndex > 0) {
                letterIndex--;
                setTimeout(animateText, speed / 2);
            } else {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(animateText, 500); // Pause avant le mot suivant
            }
        }
    }

    animateText();
});
document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('competences');
    const progressBars = document.querySelectorAll('.progress-fill');
    let animated = false;

    function isInView(el) {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0;
    }

    function animateBars() {
      if (!animated && isInView(section)) {
        progressBars.forEach(bar => {
          const target = bar.getAttribute('data-width');
          bar.style.width = target;
        });
        animated = true;
      }
    }

    window.addEventListener('scroll', animateBars);
    animateBars();
  });
  // Menu mobile
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.menu');
  const actions = document.querySelector('.actions');
  
  // Créer le menu mobile
  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  
  // Copier le contenu du menu principal
  const menuClone = menu.cloneNode(true);
  mobileMenu.appendChild(menuClone);
  
  // Ajouter le menu mobile au body
  document.body.appendChild(mobileMenu);
  
  // Gérer le clic sur le bouton hamburger
  mobileMenuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Empêcher le défilement de la page lorsque le menu est ouvert
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });
  
  // Fermer le menu lorsqu'on clique sur un lien
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      mobileMenuToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
});
// Fermer le menu lorsque la fenêtre est redimensionnée au-dessus de 1180px
function handleResize() {
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  
  if (window.innerWidth > 1180) {
    // Fermer le menu si ouvert
    mobileMenu.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Écouter les changements de taille de fenêtre
window.addEventListener('resize', handleResize);

// Exécuter une fois au chargement pour s'assurer que le menu est fermé sur les grands écrans
handleResize();