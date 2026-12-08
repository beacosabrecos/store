const cartWrapper = document.querySelector('.cart-wrapper');
const cartEmpty = document.querySelector('[data-cart-empty]');
const totalPriceEl = document.querySelector('.total-price');
const orderBtn = document.querySelector('#orderBtn');

// Відстежуємо клік по сторінці для додавання товару в кошик
window.addEventListener('click', function (event) {
    // Перевіряємо, чи здійснено клік по кнопці "У кошик"
    if (event.target.hasAttribute('data-cart')) {
        // Знаходимо картку товару (батьківський елемент .card)
        const card = event.target.closest('.card');

        // Збираємо дані з картки в об'єкт productInfo
        const productInfo = {
            id: card.dataset.id,
            img: card.querySelector('.card-img').innerText,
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
            // Шаблон обраного товару (зображення, назва, вартість, кількість)
            const cartItemHTML = `
                <div class="cart-item" data-id="${productInfo.id}">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="font-size: 32px;">${productInfo.img}</div>
                        <div>
                            <div class="cart-item-title">${productInfo.title}</div>
                            <div class="cart-item-price"><span class="price-val">${productInfo.price}</span> грн</div>
                        </div>
                    </div>
                    <div class="counter-wrapper" style="margin-bottom: 0;">
                        <button class="counter-btn" data-action="minus">-</button>
                        <div class="counter-current" data-counter>${productInfo.counter}</div>
                        <button class="counter-btn" data-action="plus">+</button>
                    </div>
                </div>
            `;

            // Відображаємо товар у кошику
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
        }

        // Скидаємо лічильник на картці товару на 1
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

// Підрахунок загальної вартості замовлення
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

// Оформлення замовлення
orderBtn.addEventListener('click', function () {
    alert(`Дякуємо за замовлення! Загальна сума: ${totalPriceEl.innerText} грн.`);
    cartWrapper.innerHTML = '';
    toggleCartStatus();
    calcCartPrice();
});