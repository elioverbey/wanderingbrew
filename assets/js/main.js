function handleSubmit() {
  const name = document.getElementById('nameInput').value;
  const email = document.getElementById('emailInput').value;

  if (name && email) {
    document.getElementById('waitlistForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }
}

function toggleFaq(button) {
  const item = button.parentElement;
  const wasActive = item.classList.contains('active');

  // Close all items
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

  // Open clicked one if it wasn't already open
  if (!wasActive) {
    item.classList.add('active');
  }
}

// Subtle parallax on hero
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const scrolled = window.pageYOffset;
  if (scrolled < window.innerHeight) {
    hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
  }
});
