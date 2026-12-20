// TD GANG website settings — replace these sample/blank URLs with your official links.
const SETTINGS = {
  youtubeChannel: "",       // Example: https://www.youtube.com/@YourChannel
  youtubeLiveVideoId: "",   // The ID after v= in a YouTube video/live URL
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
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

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
if (SETTINGS.youtubeChannel) liveLink.href = SETTINGS.youtubeChannel;
else liveLink.addEventListener('click', e => { e.preventDefault(); alert('Add your YouTube channel URL in script.js first.'); });

document.querySelectorAll('[data-video]').forEach(link => {
  const url = SETTINGS.videos[link.dataset.video];
  if (url) link.href = url;
  else link.addEventListener('click', e => { e.preventDefault(); alert('Add this video URL in script.js first.'); });
});
const socials = { frezco: 'https://www.youtube.com/results?search_query=FREZCO', kiuzee: 'https://www.youtube.com/results?search_query=KIUZEE', whatsapp: SETTINGS.whatsappChannel, tiktok: SETTINGS.tiktok };
document.querySelectorAll('[data-social]').forEach(link => {
  const url = socials[link.dataset.social];
  if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  else link.addEventListener('click', e => { e.preventDefault(); alert('Add this social link in script.js first.'); });
});
