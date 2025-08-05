document.addEventListener('DOMContentLoaded', () => {
 
  const track = document.querySelector('.carousel-track');
  const cards = Array.from(track.children);
  const prevBtn = document.querySelector('.carousel-btn.left');
  const nextBtn = document.querySelector('.carousel-btn.right');
  const requestBtn = document.getElementById('requestBtn');

  const modal = document.getElementById("requestModal");
  const cancelBtn = document.getElementById("cancelBtn");
  const submitBtn = document.getElementById("submitBtn");

 
  let currentIndex = 1;


  function updateActiveCard() {
    cards.forEach(card => card.classList.remove('active'));
    if (cards[currentIndex]) {
      cards[currentIndex].classList.add('active');
    }
  }

  function updateTrackPosition() {
    const wrapper = document.querySelector('.carousel-track-wrapper');
    const wrapperWidth = wrapper.offsetWidth;
    const cardWidth = cards[0].offsetWidth + 16; 
    const offset = (wrapperWidth / 2) - (cardWidth / 2) - (currentIndex * cardWidth);
    track.style.transform = `translateX(${offset}px)`;
  }

  function moveNext() {
    currentIndex = (currentIndex + 1) % cards.length;
    updateActiveCard();
    updateTrackPosition();
  }

  function movePrev() {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateActiveCard();
    updateTrackPosition();
  }

  function openModal() {
    modal.classList.remove("hidden");
    modal.style.display = 'flex';
    document.body.classList.add("modal-open");
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.style.display = 'none';
    document.body.classList.remove("modal-open");
    document.body.style.overflow = '';
  }

  
  updateActiveCard();
  updateTrackPosition();

 
  nextBtn.addEventListener('click', moveNext);
  prevBtn.addEventListener('click', movePrev);
  window.addEventListener('resize', updateTrackPosition);

  requestBtn.addEventListener('click', openModal);
  cancelBtn.addEventListener('click', closeModal);
  submitBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target.id === 'cancelBtn' || e.target.id === 'submitBtn' || e.target === modal) {
      closeModal();
    }
  });
});
