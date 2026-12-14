const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const backTop = document.getElementById('backTop');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 500);
});

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Project pictures and videos ---------- */
const galleries = {
  care: {
    title: 'CareConnect',
    folder: 'assets/projects/careconnect',
    theme: 'preview-care',
    slides: [
      { file: 'doctors.png', caption: 'Admin dashboard and doctor management' },
      { file: 'appointment.png', caption: 'Appointment management' }
    ]
  },
  aidflow: {
    title: 'NGO Donation & Aid Distribution',
    folder: 'assets/projects/aidflow',
    theme: 'preview-aid',
    slides: [
      { file: 'login.png', caption: 'Login screen' },
      { file: 'aidflow.png', caption: 'Admin panel: manage staff' },
      { file: 'dashboard.png', caption: 'Donors and donation history' },
      { file: 'audit.png', caption: 'Audit log' },
      { file: 'aidflow.mp4', caption: 'Project walkthrough video' }
    ]
  },
  emotion: {
    title: 'Emotion Detection',
    folder: 'assets/projects/emotion-detection',
    theme: 'preview-emotion',
    slides: [
      { file: 'emotion.jpeg', caption: 'Emotion Detection System window' }
    ]
  },
  travel: {
    title: 'Travel Booking',
    folder: 'assets/projects/travel-booking',
    theme: 'preview-travel',
    slides: [
      { file: 'travel.jpeg', caption: 'Home page' },
      { file: 'travel.mp4', caption: 'Project demo video' }
    ]
  },
  planner: {
    title: 'Smart Day Planner',
    folder: 'assets/projects/smart-day-planner',
    theme: 'preview-planner',
    slides: [
      { file: 'home.png', caption: 'Home page' },
      { file: 'Screenshot 2026-12-13 184608.png', caption: 'Search, saved places and history' },
      { file: 'Screenshot 2026-12-13 184544.png', caption: 'Smart suggestions and current weather' },
      { file: 'Screenshot 2026-12-13 184555.png', caption: 'Recent searches and city comparison' },
      { file: 'Screenshot 2026-12-13 184328.png', caption: 'Photography conditions' },
      { file: 'Screenshot 2026-12-13 184348.png', caption: 'Hourly weather' },
      { file: 'Screenshot 2026-12-13 184359.png', caption: 'Plan my day' },
      { file: 'planner (2).png', caption: 'Day plan with a smart tip' },
      { file: 'Screenshot 2026-12-13 184412.png', caption: 'Best time for a walk' },
      { file: 'Screenshot 2026-12-13 184425.png', caption: 'Choose an activity' },
      { file: 'Screenshot 2026-12-13 184439.png', caption: 'Air quality' },
      { file: 'Screenshot 2026-12-13 184454.png', caption: 'Weather notifications and alerts' },
      { file: 'Screenshot 2026-12-13 184523.png', caption: 'Weather map' },
      { file: 'weather.png', caption: 'Seven day plan' },
      { file: 'Screenshot 2026-12-13 184627.png', caption: 'Dark mode: smart suggestions' },
      { file: 'Screenshot 2026-12-13 184648.png', caption: 'Dark mode: hourly weather' }
    ]
  },
  bus: {
    title: 'Online Bus Ticket Reservation System',
    folder: 'assets/projects/onlineBus',
    theme: 'preview-bus',
    slides: [
      { file: '01.png', caption: 'Welcome screen' },
      { file: 'Screenshot 2026-12-13 153704.png', caption: 'Search buses' },
      { file: 'Screenshot 2026-12-13 153721.png', caption: 'Available buses' },
      { file: 'Screenshot 2026-12-13 153737.png', caption: 'Seat selection' },
      { file: 'Screenshot 2026-12-13 153801.png', caption: 'Passenger details and student discount' },
      { file: 'Screenshot 2026-12-13 153817.png', caption: 'Payment processing' },
      { file: 'Screenshot 2026-12-13 153829.png', caption: 'Booking confirmation email' },
      { file: 'Screenshot 2026-12-13 153835.png', caption: 'Ticket details and seat numbers' },
      { file: 'Screenshot 2026-12-13 153952.png', caption: 'Booking confirmed' },
      { file: 'Screenshot 2026-12-13 154000.png', caption: 'Fare comparison' },
      { file: 'Screenshot 2026-12-13 154015.png', caption: 'Class diagram' },
      { file: 'Screenshot 2026-12-13 154021.png', caption: 'Component diagram' },
      { file: 'Screenshot 2026-12-13 154028.png', caption: 'Deployment diagram' }
    ]
  }
};

Object.values(galleries).forEach((gallery) => {
  gallery.slides.forEach((slide) => {
    slide.type = /\.(mp4|webm|mov|m4v)$/i.test(slide.file) ? 'video' : 'image';
    slide.url = `${gallery.folder}/${encodeURIComponent(slide.file)}`;
  });
});

const lightbox = document.getElementById('lightbox');
const lbTitle = document.getElementById('lbTitle');
const lbMedia = document.getElementById('lbMedia');
const lbCaption = document.getElementById('lbCaption');
const lbCount = document.getElementById('lbCount');
const lbThumbs = document.getElementById('lbThumbs');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const lbStage = document.getElementById('lbStage');

let activeGallery = null;
let activeIndex = 0;
let lastFocused = null;

function stopVideo() {
  const video = lbMedia.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}

function buildPlaceholder(slide) {
  const box = document.createElement('div');
  box.className = `lightbox-placeholder ${activeGallery.theme}`;
  const title = document.createElement('strong');
  title.textContent = slide.caption;
  const hint = document.createElement('small');
  hint.textContent = `File not found: ${activeGallery.folder}/${slide.file}`;
  box.append(title, hint);
  return box;
}

function showSlide(index) {
  const total = activeGallery.slides.length;
  activeIndex = (index + total) % total;
  const slide = activeGallery.slides[activeIndex];

  stopVideo();
  lbMedia.replaceChildren();
  lbCaption.textContent = slide.caption;
  lbCount.textContent = `${activeIndex + 1} / ${total}`;

  lbThumbs.querySelectorAll('.thumb').forEach((thumb, i) => {
    const isActive = i === activeIndex;
    thumb.classList.toggle('active', isActive);
    thumb.setAttribute('aria-current', String(isActive));
    if (isActive) thumb.scrollIntoView({ block: 'nearest', inline: 'center' });
  });

  let element;
  if (slide.type === 'video') {
    element = document.createElement('video');
    element.controls = true;
    element.playsInline = true;
    element.preload = 'metadata';
    element.setAttribute('aria-label', `${activeGallery.title}: ${slide.caption}`);
    element.src = slide.url;
  } else {
    element = document.createElement('img');
    element.alt = `${activeGallery.title}: ${slide.caption}`;
    element.src = slide.url;
  }
  element.addEventListener('error', () => lbMedia.replaceChildren(buildPlaceholder(slide)), { once: true });
  lbMedia.append(element);

  /* Load the neighbouring pictures early so arrows feel instant */
  [1, -1].forEach((step) => {
    const next = activeGallery.slides[(activeIndex + step + total) % total];
    if (next.type === 'image') new Image().src = next.url;
  });
}

function buildThumbs() {
  lbThumbs.replaceChildren();
  activeGallery.slides.forEach((slide, i) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = `thumb ${activeGallery.theme}`;
    thumb.setAttribute('aria-label', `Show ${slide.type} ${i + 1}: ${slide.caption}`);
    if (slide.type === 'video') {
      thumb.classList.add('is-video');
      thumb.textContent = '▶';
    } else {
      thumb.classList.add('has-image');
      thumb.style.backgroundImage = `url("${slide.url}")`;
    }
    thumb.addEventListener('click', () => showSlide(i));
    lbThumbs.append(thumb);
  });
}

function openGallery(key, trigger) {
  const gallery = galleries[key];
  if (!gallery) return;
  activeGallery = gallery;
  lastFocused = trigger || document.activeElement;
  lbTitle.textContent = gallery.title;
  buildThumbs();
  lightbox.hidden = false;
  document.documentElement.classList.add('lb-open');
  showSlide(0);
  lbClose.focus();
}

function closeGallery() {
  if (lightbox.hidden) return;
  stopVideo();
  lightbox.hidden = true;
  document.documentElement.classList.remove('lb-open');
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

document.querySelectorAll('.project-preview[data-gallery]').forEach((preview) => {
  const gallery = galleries[preview.dataset.gallery];
  if (!gallery) return;

  const pictures = gallery.slides.filter((slide) => slide.type === 'image').length;
  const videos = gallery.slides.length - pictures;
  const label = [
    pictures ? `${pictures} ${pictures === 1 ? 'picture' : 'pictures'}` : '',
    videos ? `${videos} ${videos === 1 ? 'video' : 'videos'}` : ''
  ].filter(Boolean).join(' · ');

  preview.setAttribute('role', 'button');
  preview.setAttribute('tabindex', '0');
  preview.setAttribute('aria-label', `Open ${gallery.title} gallery`);

  const badge = document.createElement('span');
  badge.className = 'gallery-badge';
  badge.textContent = `▣ ${label}`;
  preview.append(badge);

  preview.addEventListener('click', () => openGallery(preview.dataset.gallery, preview));
  preview.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openGallery(preview.dataset.gallery, preview);
    }
  });
});

lbClose.addEventListener('click', closeGallery);
document.getElementById('lbBackdrop').addEventListener('click', closeGallery);
lbPrev.addEventListener('click', () => showSlide(activeIndex - 1));
lbNext.addEventListener('click', () => showSlide(activeIndex + 1));

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  const onVideo = document.activeElement && document.activeElement.tagName === 'VIDEO';
  if (event.key === 'Escape') closeGallery();
  else if (event.key === 'ArrowLeft' && !onVideo) showSlide(activeIndex - 1);
  else if (event.key === 'ArrowRight' && !onVideo) showSlide(activeIndex + 1);
  else if (event.key === 'Tab') {
    const focusable = [...lightbox.querySelectorAll('button, video')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

let touchStartX = null;
lbStage.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
lbStage.addEventListener('touchend', (event) => {
  if (touchStartX === null) return;
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(deltaX) > 50) showSlide(activeIndex + (deltaX < 0 ? 1 : -1));
}, { passive: true });
