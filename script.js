// ========== MAGNETIC CURSOR ==========
const cursor = document.createElement('div');
cursor.classList.add('magnetic-cursor');
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.25;
  cursorY += (mouseY - cursorY) * 0.25;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
document.addEventListener('mouseenter', () => cursor.style.opacity = '1');

// ========== AOS INIT ==========
AOS.init({
  duration: 1000,
  easing: 'ease-out-cubic',
  once: true,
  offset: 100,
});

// ========== SIDE DRAWER ==========
const hamburger = document.getElementById('hamburger');
const sideDrawer = document.getElementById('sideDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const drawerLinks = document.querySelectorAll('.drawer-link');

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  hamburger.classList.toggle('active');
  sideDrawer.classList.toggle('active');
  drawerOverlay.classList.toggle('active');
});

drawerOverlay.addEventListener('click', () => {
  hamburger.classList.remove('active');
  sideDrawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
});

drawerLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    sideDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
  });
});

// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.padding = window.scrollY > 50
    ? '0.85rem 3rem'
    : '1.25rem 3rem';
});

// ========== WORK SECTION SPOTLIGHT ==========
function startSpotlight() {
  const cards = Array.from(document.querySelectorAll('.work-card'));
  if (cards.length === 0) return;

  // shuffle array randomly
  function shuffle(arr) {
    let array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  const shuffled = shuffle(cards);
  let index = 0;
  let spotlightDone = false;

  function highlightNext() {
    if (spotlightDone) return;

    // remove spotlight from all
    cards.forEach(c => c.classList.remove('spotlight'));

    if (index < shuffled.length) {
      // spotlight current
      shuffled[index].classList.add('spotlight');
      index++;
      setTimeout(highlightNext, 3000);
    } else {
      // all done — remove all spotlights, settle to normal
      setTimeout(() => {
        cards.forEach(c => c.classList.remove('spotlight'));
        spotlightDone = true;
      }, 3000);
    }
  }

  highlightNext();
}

// trigger spotlight when work section enters viewport
const workSection = document.querySelector('#work');
if (workSection) {
  let spotlightTriggered = false;
  const workObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !spotlightTriggered) {
        spotlightTriggered = true;
        setTimeout(startSpotlight, 400);
        workObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  workObserver.observe(workSection);
}

// ========== ACHIEVEMENTS CAROUSEL ==========
const achSlides = document.querySelectorAll('.ach-slide');
const achDotsContainer = document.getElementById('achDots');
const achPrevBtn = document.getElementById('achPrev');
const achNextBtn = document.getElementById('achNext');
const total = achSlides.length;

let achCurrent = 0;
let achTimer;

// build dots
achSlides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('ach-dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToAch(i));
  achDotsContainer.appendChild(dot);
});

function updateCounter() {
  achSlides.forEach((slide, i) => {
    const counter = slide.querySelector('.ach-counter');
    if (counter) {
      const num = String(i + 1).padStart(2, '0');
      const tot = String(total).padStart(2, '0');
      counter.textContent = `${num} / ${tot}`;
    }
  });
}

function goToAch(index) {
  achSlides[achCurrent].classList.remove('active');
  document.querySelectorAll('.ach-dot')[achCurrent].classList.remove('active');

  achCurrent = (index + total) % total;

  achSlides[achCurrent].classList.add('active');
  document.querySelectorAll('.ach-dot')[achCurrent].classList.add('active');

  resetAchTimer();
}

function resetAchTimer() {
  clearInterval(achTimer);
  achTimer = setInterval(() => goToAch(achCurrent + 1), 5000);
}

updateCounter();
achPrevBtn.addEventListener('click', () => goToAch(achCurrent - 1));
achNextBtn.addEventListener('click', () => goToAch(achCurrent + 1));

resetAchTimer();

// ========== PROJECTS SLIDER ==========
const projSlides = document.querySelectorAll('.proj-slide');
const projPrevBtn = document.getElementById('projPrev');
const projNextBtn = document.getElementById('projNext');
const projDotsContainer = document.getElementById('projDots');

let projCurrent = 0;
const projTotal = projSlides.length;

// build dots
projSlides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('proj-dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToProj(i));
  projDotsContainer.appendChild(dot);
});

// init positions
projSlides.forEach((slide, i) => {
  slide.style.transform = `translateX(${i * 100}%)`;
});

function goToProj(index) {
  // remove active from current dot
  document.querySelectorAll('.proj-dot')[projCurrent].classList.remove('active');

  projCurrent = (index + projTotal) % projTotal;

  // move all slides
  projSlides.forEach((slide, i) => {
    slide.style.transform = `translateX(${(i - projCurrent) * 100}%)`;
  });

  // animate dot — briefly scale up then settle
  const dots = document.querySelectorAll('.proj-dot');
  dots[projCurrent].classList.add('active');
  dots[projCurrent].style.transform = 'scale(1.4)';
  setTimeout(() => {
    dots[projCurrent].style.transform = 'scale(1)';
  }, 300);
}

projPrevBtn.addEventListener('click', () => goToProj(projCurrent - 1));
projNextBtn.addEventListener('click', () => goToProj(projCurrent + 1));

// ========== ROAD AHEAD ANIMATION ==========
const roadSection = document.querySelector('.road');
const roadLine = document.querySelector('.road-line');
const roadParas = document.querySelectorAll('.road-text p');

if (roadSection) {
  let roadAnimated = false;
  const roadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !roadAnimated) {
        roadAnimated = true;

        // step 1 — draw the line
        roadLine.classList.add('animate');

        // step 2 — fade in paragraphs after line finishes
        setTimeout(() => {
          roadParas.forEach(p => p.classList.add('animate'));
        }, 900);

        roadObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  roadObserver.observe(roadSection);
}