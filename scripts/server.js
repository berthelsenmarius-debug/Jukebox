// Category selction
const buttons = document.querySelectorAll('.categories button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    console.log(`Category selected: ${button.textContent}`);
    buttons.forEach(btn => btn.classList.toggle('active', btn === button));
  });
});