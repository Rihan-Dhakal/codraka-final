// -------------------------
// GSAP + ScrollTrigger + Locomotive Scroll Setup
// -------------------------
gsap.registerPlugin(ScrollTrigger);

const scrollContainer = document.querySelector('[data-scroll-container]');

const scroll = new LocomotiveScroll({
  el: scrollContainer,
  smooth: true,
  smartphone: { smooth: true },
  tablet: { smooth: true }
});

scroll.on('scroll', ScrollTrigger.update);

ScrollTrigger.scrollerProxy(scrollContainer, {
  scrollTop(value) {
    return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
  },
  pinType: scrollContainer.style.transform ? 'transform' : 'fixed'
});

ScrollTrigger.addEventListener('refresh', () => scroll.update());
ScrollTrigger.refresh();

// -------------------------
// REUSABLE FUNCTIONS
// -------------------------
function setupSectionChildrenFadeIn(sectionSelector, childSelector, delayBetweenChildren = 0.1, startOffset = 'top 85%') {
  const section = document.querySelector(sectionSelector);
  if (!section) return;

  const children = gsap.utils.toArray(section.querySelectorAll(childSelector));

  children.forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      delay: i * delayBetweenChildren,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        scroller: scrollContainer,
        start: startOffset,
        toggleActions: "play none none reverse"
      }
    });
  });
}

function setupMainSectionFadeIn(sectionSelector, startOffset = 'top 90%', duration = 1.5) {
  gsap.from(sectionSelector, {
    opacity: 0,
    y: 100,
    duration: duration,
    ease: "power3.out",
    scrollTrigger: {
      trigger: sectionSelector,
      scroller: scrollContainer,
      start: startOffset,
      toggleActions: "play none none reverse"
    }
  });
}

// -------------------------
// HERO SECTION ANIMATION
// -------------------------
gsap.from('header', {
  opacity: 0,
  y: -50,
  duration: 1,
  ease: "power3.out",
  delay: 0.3
});

gsap.utils.toArray('.hero-text h1, .hero-text h4').forEach((el, i) => {
  gsap.from(el, {
    opacity: 0,
    y: 50,
    delay: i * 0.2,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      scroller: scrollContainer,
      start: 'top 70%'
    }
  });
});

// -------------------------
// FEATURES SECTION ANIMATION
// -------------------------
setupMainSectionFadeIn('.features-section', 'top 90%', 1.5);
setupSectionChildrenFadeIn('.features-section', '.section-header h2, .section-header p', 0.15, 'top 85%');
setupSectionChildrenFadeIn('.features-section', '.feature-card', 0.1, 'top 75%');

// -------------------------
// SERVICES SECTION ANIMATION
// -------------------------
setupMainSectionFadeIn('.services-section-v2', 'top 90%', 1.5);

gsap.from(".services-section-v2 .section-top-header .main-section-title, .services-section-v2 .section-top-header .section-description-v2", {
  opacity: 0,
  y: 50,
  duration: 1.2,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".services-section-v2",
    scroller: scrollContainer,
    start: "top 80%",
    toggleActions: "play none none reverse",
  }
});

setupSectionChildrenFadeIn('.services-section-v2', '.service-card-v2', 0.15, 'top 75%');

// -------------------------
// CONTACT SECTION ANIMATION
// -------------------------
setupMainSectionFadeIn('.contact-section', 'top 90%', 1.5);
setupSectionChildrenFadeIn('.contact-section', 'h2, p, form, .contact-info', 0.1, 'top 80%');

// -------------------------
// DYNAMIC ELEMENTS
// -------------------------
const expertiseText = document.getElementById('expertiseText');
if (expertiseText) {
  scroll.on('scroll', (obj) => {
    const scrollY = obj.scroll.y;
    const maxScroll = obj.limit.y;
    const progress = scrollY / maxScroll;

    const moveY = 50 + progress * 100;
    const scale = 1 + progress * 2;

    expertiseText.style.top = `${moveY}%`;
    expertiseText.style.transform = `translate(-50%, -50%) scale(${scale})`;

    const gray = Math.floor(255 - progress * 255);
    expertiseText.style.color = `rgb(${gray}, ${gray}, 255)`;
  });
}

const topElement = document.querySelector('.top-element');
if (topElement) {
  let lastScroll = 0;
  scroll.on('scroll', (obj) => {
    const currentScroll = obj.scroll.y;
    topElement.style.transform = currentScroll > lastScroll ? 'translateY(-100%)' : 'translateY(0)';
    lastScroll = currentScroll;
  });
}

// Fixed background image animation
gsap.to(".fixed-background-image", {
  y: "20%",
  rotation: 10,
  opacity: 0.4,
  ease: "none",
  scrollTrigger: {
    trigger: ".services-section-v2",
    scroller: scrollContainer,
    start: "top top",
    end: "bottom top",
    scrub: true,
  }
});

// -------------------------
// SMOOTH SCROLLING FOR ANCHORS
// -------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href');
    scroll.scrollTo(target);
  });
});

// -------------------------
// GET STARTED BUTTON SCROLL
// -------------------------
const getStartedBtn = document.querySelector('[data-target="contacts"]');
if (getStartedBtn) {
  getStartedBtn.addEventListener("click", () => {
    scroll.scrollTo("#contacts", {
      duration: 1200,
      easing: [0.65, 0, 0.35, 1],
      disableLerp: true
    });
  });
}
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('.nav');              // <nav>
    const navLinks = document.querySelectorAll('.nav-item'); // each <a>

    if (hamburger && nav) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active'); // animate icon
            nav.classList.toggle('open');        // ✅ match CSS
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                nav.classList.remove('open');    // ✅ close
            });
        });
    }
});
