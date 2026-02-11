let currentStep = 1; // Начинаем с первого шага

function nextStep(stepNumber) {
    // Скрываем текущий активный шаг
    const currentActiveStep = document.querySelector('.card-step.active');
    if (currentActiveStep) {
        currentActiveStep.classList.remove('active');
    }

    // Показываем следующий шаг
    const nextActiveStep = document.getElementById('step' + stepNumber);
    if (nextActiveStep) {
        nextActiveStep.classList.add('active');
        currentStep = stepNumber; // Обновляем текущий шаг
    }
}

function repeatStep(stepNumber) {
    // Просто переходим на тот же шаг (для кнопки "Не-а")
    nextStep(stepNumber);
}

// Инициализация: убедимся, что первый шаг активен при загрузке
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('step1').classList.add('active');
});

// ------------- Эффект падающих сердечек (дополнительно) -------------

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');

    // Случайный размер сердечка
    const size = Math.random() * 15 + 10; // От 10px до 25px
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';

    // Случайная начальная позиция X
    const startX = Math.random() * window.innerWidth;
    heart.style.left = startX + 'px';

    // Случайная конечная позиция X и Y для анимации
    const endX = Math.random() * 200 - 100; // От -100 до 100 относительно startX
    const endY = window.innerHeight + 50; // Падает за пределы экрана

    // Задаем переменные для CSS анимации
    heart.style.setProperty('--x-end', `${endX}px`);
    heart.style.setProperty('--y-end', `${endY}px`);

    // Случайная длительность анимации
    const duration = Math.random() * 3 + 2; // От 2 до 5 секунд
    heart.style.animationDuration = duration + 's';

    // Случайная задержка анимации, чтобы сердечки появлялись не одновременно
    const delay = Math.random() * 2; // От 0 до 2 секунд
    heart.style.animationDelay = delay + 's';

    document.body.appendChild(heart);

    // Удаляем сердечко после завершения анимации, чтобы не перегружать DOM
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Создаем сердечки через случайные интервалы
setInterval(createHeart, 300); // Каждые 300мс создаем новое сердечко