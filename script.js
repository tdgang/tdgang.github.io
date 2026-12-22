// TD GANG — Christmas Edition settings
const SETTINGS = {
  youtubeChannel: "https://www.youtube.com/@OfficialFrezco18",
  youtubeLiveVideoId: "",
  whatsappChannel: "",
  tiktok: "",
  videos: {
    minecraft: "",
    freefire: "",
    edits: ""
  }
};

document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

const liveLink = document.getElementById('liveLink');
if (SETTINGS.youtubeLiveVideoId) {
  const frame = document.createElement('iframe');
  frame.title = 'TD GANG YouTube Live';
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(SETTINGS.youtubeLiveVideoId)}?autoplay=0`;
  frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  const player = document.getElementById('player');
  player.replaceChildren(frame);
}
if (SETTINGS.youtubeChannel && liveLink) {
  liveLink.href = SETTINGS.youtubeChannel;
  liveLink.target = '_blank';
  liveLink.rel = 'noopener noreferrer';
}

document.querySelectorAll('[data-video]').forEach(link => {
  const url = SETTINGS.videos[link.dataset.video];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.addEventListener('click', e => {
      e.preventDefault();
      alert('Video link coming soon.');
    });
  }
});

const socials = {
  frezco: 'https://www.youtube.com/@OfficialFrezco18',
  kiuzee: '',
  whatsapp: SETTINGS.whatsappChannel,
  tiktok: SETTINGS.tiktok
};
document.querySelectorAll('[data-social]').forEach(link => {
  const url = socials[link.dataset.social];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else if (link.dataset.social === 'kiuzee') {
    link.addEventListener('click', e => e.preventDefault());
  } else {
    link.addEventListener('click', e => {
      e.preventDefault();
      alert('This link will be added soon.');
    });
  }
});

// Scroll reveal effects.
const revealTargets = document.querySelectorAll(
  '.heading, .livebox, .card, .team-intro, .owner, .roster, .news article, .download, .contact > div'
);
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Ambient red particles.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const particleLayer = document.createElement('div');
  particleLayer.className = 'floating-particles';
  particleLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(particleLayer);
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    dot.style.left = `${(i * 37) % 100}%`;
    dot.style.bottom = `${-10 - ((i * 13) % 35)}px`;
    dot.style.animationDelay = `${(i % 12) * -1.7}s`;
    dot.style.animationDuration = `${15 + (i % 9) * 2}s`;
    particleLayer.appendChild(dot);
  }
}

// Lightweight snowfall.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const snowLayer = document.createElement('div');
  snowLayer.className = 'christmas-snow';
  snowLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(snowLayer);
  const snowSymbols = ['❄', '✧', '·'];
  for (let i = 0; i < 24; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = snowSymbols[i % snowSymbols.length];
    flake.style.left = `${(i * 43) % 100}%`;
    flake.style.fontSize = `${8 + (i % 4) * 3}px`;
    flake.style.animationDuration = `${10 + (i % 8) * 2}s`;
    flake.style.animationDelay = `${-(i % 13) * 1.4}s`;
    snowLayer.appendChild(flake);
  }
  const holidayCorner = document.createElement('div');
  holidayCorner.className = 'holiday-corner';
  holidayCorner.setAttribute('aria-hidden', 'true');
  holidayCorner.textContent = '🎄🎁';
  document.body.appendChild(holidayCorner);
}

// Desktop-only gentle card tilt.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(850px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}
