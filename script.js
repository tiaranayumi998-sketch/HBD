const heartsContainer = document.querySelector('.hearts');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 200 - 100 + 'px'; // posisi random kiri kanan
  heart.style.animationDuration = (3 + Math.random() * 2) + 's'; // durasi random

  heartsContainer.appendChild(heart);

  // hapus love setelah animasi selesai
  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// bikin love-love muncul tiap 300ms
setInterval(createHeart, 300);