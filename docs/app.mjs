const jokes = [
  "Why did the scarecrow win an award? Because he was outstanding in his field!",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "What do you call fake spaghetti? An impasta!",
  "Why don't scientists trust atoms? Because they make up everything.",
  "I would tell you a UDP joke, but you might not get it.",
  "Why was the math book sad? It had too many problems.",
  "Why did the coffee file a police report? It got mugged.",
  "I don't trust stairs. They're always up to something."
];
const jokeEl = document.getElementById('joke');
const nextBtn = document.getElementById('next');
function showJoke(){
  const random = jokes[Math.floor(Math.random()*jokes.length)];
  jokeEl.textContent = random;
  jokeEl.classList.remove('joke');
  void jokeEl.offsetWidth; // trigger reflow
  jokeEl.classList.add('joke');
}
nextBtn.addEventListener('click', showJoke);
window.addEventListener('DOMContentLoaded', showJoke);