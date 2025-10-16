document.addEventListener('mousemove', function(e) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const body = document.body;

    // Вычисляем цвета на основе положения мыши
    const red = Math.floor(Math.min(1, x * 2) * 255);
    const green = Math.floor(Math.min(1, y * 2) * 255);
    const blue = Math.floor(Math.min(1, (x + y) / 2) * 255);

    const invertedRed = 255 - red;
    const invertedGreen = 255 - green;
    const invertedBlue = 255 - blue;

    // Устанавливаем радиальный градиент как фон
    body.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgb(${red}, ${green}, ${blue}), rgb(${invertedRed}, ${invertedGreen}, ${invertedBlue}))`;
});
