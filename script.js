const envelope = document.getElementById('openEnvelope');
const letter = document.getElementById('letter');
const showSurprise = document.getElementById('showSurprise');
const hiddenMessage = document.getElementById('hiddenMessage');
const music = document.getElementById('music');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  setTimeout(() => {
    letter.classList.add('visible');
    letter.setAttribute('aria-hidden', 'false');
    letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 650);

  if (music) {
    music.play().catch(() => {
      // Browser blocked autoplay; user can still open the letter normally.
    });
  }
});

showSurprise.addEventListener('click', () => {
  hiddenMessage.classList.add('visible');
  hiddenMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
