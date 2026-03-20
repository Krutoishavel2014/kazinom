// Получаем элементы DOM
const boxes = document.querySelectorAll('.box');
const scoreDisplay = document.querySelector('.score');

const money = document.querySelector('.money');
let x = 1000;


const startButton = document.getElementById('start');

// Переменные состояния игры
let prizePosition = -1; // позиция приза (0, 1 или 2)
let playerScore = 0; // счёт игрока
let isGameActive = false; // флаг активности игры

// Инициализация игры
function initGame() {
  // Скрываем приз во всех блоках
  boxes.forEach(box => {
    const img = box.querySelector('img');
    img.src = 'img/1.jpg'; // обычная картинка
  });

  // Случайным образом выбираем позицию приза
  prizePosition = Math.floor(Math.random() * 3);

  console.log(prizePosition)


  // Показываем, что игра началась (можно добавить анимацию перемешивания)
  isGameActive = true;
  scoreDisplay.textContent = `Очки: ${playerScore}`;
  money.innerHTML = `твоя деньга: ${x} рублей`
}

// Обработка клика по блоку
function handleBoxClick(event) {
  if (!isGameActive) return; // если игра не активна, игнорируем клик

  if (x <= 0){
      money.innerHTML = `иди посмори 3 цифры на обороте карты у мамы(123). ты лох аахахах у тебя ${x} рублей`;
      return;
}
  



  const clickedBox = event.currentTarget;
  const boxIndex = parseInt(clickedBox.querySelector('img').getAttribute('data-box'));

  // Проверяем, угадал ли игрок
  if (boxIndex === prizePosition) {
    // Игрок угадал: показываем приз и увеличиваем счёт
    const prizeImg = clickedBox.querySelector('img');
    prizeImg.src = 'img/pobeda.jpg'; // картинка приза
    playerScore++;
    x = x+500;
    scoreDisplay.textContent = `Очки: ${playerScore} (Угадал!)`;
  } else {
    // Игрок не угадал: показываем, где был приз
    const correctBox = boxes[prizePosition];
    const correctImg = correctBox.querySelector('img');
    correctImg.src = 'img/pobeda.jpg';
    scoreDisplay.textContent = `Очки: ${playerScore} (Не угадал! Приз был в позиции ${prizePosition + 1})`;
    x= x-200
    
  }

  // Деактивируем игру до следующего раунда
  isGameActive = false;
}

// Сброс игры по кнопке
function resetGame() {
  initGame();
}

// Добавляем обработчики событий
boxes.forEach(box => {
  box.addEventListener('click', handleBoxClick);
});

startButton.addEventListener('click', resetGame);

// Запускаем первый раунд при загрузке страницы
window.addEventListener('DOMContentLoaded', initGame);


let popolnit = document.getElementById('popolnit')



popolnit.addEventListener ('click', ()=>{


let z = +prompt('напиши 3 цифры')
if(z != 123){
  
  alert('ты мне врешь')
  return;}

  x = x+1000
  money.innerHTML = `твоя деньга: ${x} рублей`

})
