// Відстежуємо клік по сторінці для роботи лічильників (+ / -) та видалення з кошика
window.addEventListener('click', function (event) {
    let counter;

    // Перевіряємо клік по кнопках "+" або "-"
    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
        const counterWrapper = event.target.closest('.counter-wrapper');
        counter = counterWrapper.querySelector('[data-counter]');
    }

    // Збільшення кількості
    if (event.target.dataset.action === 'plus') {
        counter.innerText = ++counter.innerText;
        if (typeof calcCartPrice === 'function') calcCartPrice();
    }

    // Зменшення кількості та видалення товару з кошика, якщо кількість стає менше 1
    if (event.target.dataset.action === 'minus') {
        if (parseInt(counter.innerText) > 1) {
            counter.innerText = --counter.innerText;
        } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
            // Видаляємо товар із кошика
            event.target.closest('.cart-item').remove();
            if (typeof toggleCartStatus === 'function') toggleCartStatus();
        }
        if (typeof calcCartPrice === 'function') calcCartPrice();
    }

    // Швидке видалення товару з кошика по кнопці "✕"
    if (event.target.dataset.action === 'remove') {
        event.target.closest('.cart-item').remove();
        if (typeof toggleCartStatus === 'function') toggleCartStatus();
        if (typeof calcCartPrice === 'function') calcCartPrice();
    }
});