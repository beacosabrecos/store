// Відстежуємо клік по сторінці для роботи лічильників (+ / -)
window.addEventListener('click', function (event) {
    let counter;

    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
        const counterWrapper = event.target.closest('.counter-wrapper');
        counter = counterWrapper.querySelector('[data-counter]');
    }

    if (event.target.dataset.action === 'plus') {
        counter.innerText = ++counter.innerText;
        if (typeof calcCartPrice === 'function') calcCartPrice();
    }

    if (event.target.dataset.action === 'minus') {
        if (parseInt(counter.innerText) > 1) {
            counter.innerText = --counter.innerText;
        } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
            event.target.closest('.cart-item').remove();
            if (typeof toggleCartStatus === 'function') toggleCartStatus();
        }
        if (typeof calcCartPrice === 'function') calcCartPrice();
    }
});