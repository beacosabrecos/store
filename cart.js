const cartWrapper = document.querySelector('.cart-wrapper');
const cartEmpty = document.querySelector('[data-cart-empty]');
const totalPriceEl = document.querySelector('.total-price');
const orderBtn = document.querySelector('#orderBtn');

// Відстежуємо клік по кнопці "У кошик"
window.addEventListener('click', function (event) {
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');

        const productInfo = {
            id: card.dataset.id,
            img: card.querySelector('.card-img').innerText,
            title: card.querySelector('.card-title').innerText,
            price: parseInt(card.querySelector('.price-val').innerText),
            counter: parseInt(card.querySelector('[data-counter]').innerText)
        };

        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

        if (itemInCart) {
            const counterEl = itemInCart.querySelector('[data-counter]');
            counterEl.innerText = parseInt(counterEl.innerText) + productInfo.counter;
        } else {
            const cartItemHTML = `
                <div class="cart-item" data-id="${productInfo.id}">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="font-size: 32px;">${productInfo.img}</div>
                        <div>
                            <div class="cart-item-title">${productInfo.title}</div>
                            <div class="cart-item-price"><span class="price-val">${productInfo.price}</span> грн</div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <div class="counter-wrapper" style="margin-bottom: 0;">
                            <button class="counter-btn" data-action="minus">-</button>
                            <div class="counter-current" data-counter>${productInfo.counter}</div>
                            <button class="counter-btn" data-action="plus">+</button>
                        </div>
                        <button data-action="remove" title="Видалити товар" style="border: none; background: transparent; color: #ef4444; font-size: 18px; font-weight: bold; cursor: pointer; padding: 4px;">✕</button>
                    </div>
                </div>
            `;
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
        }

        card.querySelector('[data-counter]').innerText = '1';

        toggleCartStatus();
        calcCartPrice();
    }
});

function toggleCartStatus() {
    if (cartWrapper.children.length > 0) {
        cartEmpty.style.display = 'none';
        orderBtn.disabled = false;
    } else {
        cartEmpty.style.display = 'block';
        orderBtn.disabled = true;
    }
}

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

orderBtn.addEventListener('click', function () {
    alert(`Дякуємо за замовлення! Загальна сума: ${totalPriceEl.innerText} грн.`);
    cartWrapper.innerHTML = '';
    toggleCartStatus();
    calcCartPrice();
});