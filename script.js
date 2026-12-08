const cartWrapper = document.querySelector('.cart-wrapper');
const cartEmpty = document.querySelector('[data-cart-empty]');
const totalPriceEl = document.querySelector('.total-price');
const orderBtn = document.querySelector('#orderBtn');

// Відстежуємо будь-який клік на сторінці (window)
window.addEventListener('click', function (event) {
    let counter;

    // 1. Перевіряємо, чи клікнули по кнопці "+" або "-"
    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
        // Знаходимо батьківський блок лічильника
        const counterWrapper = event.target.closest('.counter-wrapper');
        // Знаходимо сам елемент із числом всередині цього блоку
        counter = counterWrapper.querySelector('[data-counter]');
    }

    // Збільшення лічильника
    if (event.target.dataset.action === 'plus') {
        counter.innerText = ++counter.innerText;
        calcCartPrice();
    }

    // Зменшення лічильника
    if (event.target.dataset.action === 'minus') {
        if (parseInt(counter.innerText) > 1) {
            counter.innerText = --counter.innerText;
        } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
            // Якщо зменшуємо до 0 всередині кошика — видаляємо товар із кошика
            event.target.closest('.cart-item').remove();
            toggleCartStatus();
        }
        calcCartPrice();
    }

    // 2. Додавання товару в кошик
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');

        const productInfo = {
            id: card.dataset.id,
            title: card.querySelector('.card-title').innerText,
            price: parseInt(card.querySelector('.price-val').innerText),
            counter: parseInt(card.querySelector('[data-counter]').innerText)
        };

        // Перевіряємо, чи такий товар уже є в кошику
        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

        if (itemInCart) {
            const counterEl = itemInCart.querySelector('[data-counter]');
            counterEl.innerText = parseInt(counterEl.innerText) + productInfo.counter;
        } else {
            const cartItemHTML = `
                <div class="cart-item" data-id="${productInfo.id}">
                    <div>
                        <div class="cart-item-title">${productInfo.title}</div>
                        <div class="cart-item-price"><span class="price-val">${productInfo.price}</span> грн</div>
                    </div>
                    <div class="counter-wrapper" style="margin-bottom: 0;">
                        <button class="counter-btn" data-action="minus">-</button>
                        <div class="counter-current" data-counter>${productInfo.counter}</div>
                        <button class="counter-btn" data-action="plus">+</button>
                    </div>
                </div>
            `;
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
        }

        // Скидаємо лічильник на картці товару назад на 1
        card.querySelector('[data-counter]').innerText = '1';

        toggleCartStatus();
        calcCartPrice();
    }
});

// Показуємо або ховаємо напис "Кошик порожній"
function toggleCartStatus() {
    if (cartWrapper.children.length > 0) {
        cartEmpty.style.display = 'none';
        orderBtn.disabled = false;
    } else {
        cartEmpty.style.display = 'block';
        orderBtn.disabled = true;
    }
}

// Підрахунок загальної вартості товарів у кошику
function calcCartPrice() {
    const cartItems = cartWrapper.querySelectorAll('.cart-item');
    let total = 0;

    cartItems.forEach(function (item) {
        const amount = parseInt(item.querySelector('[data-counter]').innerText);
        const price = parseInt(item.querySelector('.price-val').innerText);
        total += amount * price;
    });

    totalPriceEl.innerText = total;
}

// Імітація оформлення замовлення
orderBtn.addEventListener('click', function () {
    alert(`Дякуємо за замовлення! Загальна сума: ${totalPriceEl.innerText} грн.`);
    cartWrapper.innerHTML = '';
    toggleCartStatus();
    calcCartPrice();
});