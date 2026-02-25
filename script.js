const showEnvelopeBtn = document.getElementById('show-envelope');
const envelopeSection = document.querySelector('.envelope-section');
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const openLetterBtn = document.getElementById('open-letter');
const finalText = document.getElementById('final-text');

showEnvelopeBtn.addEventListener('click', () => {
  envelopeSection.classList.remove('hidden');
  openLetterBtn.classList.remove('hidden');
  envelopeSection.scrollIntoView({ behavior: 'smooth' });
});

openLetterBtn.addEventListener('click', () => {
  envelope.querySelector('.flap').style.transform = 'rotateX(-180deg)';
  letter.classList.remove('hidden');
  letter.style.transform = 'translateY(-20px)';
  setTimeout(() => {
    finalText.classList.remove('hidden');
    finalText.scrollIntoView({ behavior: 'smooth' });
  }, 1200);
});
