document.querySelector('.play-btn').addEventListener('click', () => {
  alert('Showreel video will play here!');
});
const image = document.querySelector('.image-container img');
const images = [
  'images/laptop.png',
  'images/chair.jpg',
  'images/nma.jpg' 
];

let currentIndex = 0;

document.querySelector('.arrow.right').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  image.src = images[currentIndex];
});

document.querySelector('.arrow.left').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  image.src = images[currentIndex];
});
