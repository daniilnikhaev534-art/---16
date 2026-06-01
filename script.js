document.addEventListener('DOMContentLoaded', () => {

    let cart = JSON.parse(localStorage.getItem('pizzaCart')) || [];

    const cartBadges = document.querySelectorAll('.cart-badge');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const addressForm = document.getElementById('address-form');

    function addItemToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        
        animateBadge();
        updateCartUI();
    }

    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartBadges.forEach(badge => badge.textContent = totalItems);

        if (cartTotalEl) {
            cartTotalEl.textContent = `${totalPrice} ₽`;
        }

        if (cartItemsList) {
            cartItemsList.innerHTML = ''; 
            
            if (cart.length === 0) {
                cartItemsList.innerHTML = '<li class="list-group-item text-center text-muted">Ваша корзина пуста</li>';
            } else {
                cart.forEach(item => {
                    const li = document.createElement('li');
                    li.className = 'list-group-item d-flex justify-content-between align-items-center';
                    li.innerHTML = `
                        <div>
                            <h6 class="my-0">${item.name}</h6>
                            <small class="text-muted">${item.price} ₽ x ${item.quantity}</small>
                        </div>
                        <div class="d-flex align-items-center">
                            <span class="fw-bold me-3">${item.price * item.quantity} ₽</span>
                            <button class="btn btn-sm btn-outline-danger remove-item" data-id="${item.id}" title="Удалить">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    `;
                    cartItemsList.appendChild(li);
                });
            }
        }

        if (checkoutBtn) {
            checkoutBtn.disabled = cart.length === 0;
        }

        localStorage.setItem('pizzaCart', JSON.stringify(cart));
    }

    function animateBadge() {
        cartBadges.forEach(badge => {
            badge.classList.add('pop');
            setTimeout(() => badge.classList.remove('pop'), 200);
        });
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const button = e.target.closest('button');
            const id = button.dataset.id;
            const name = button.dataset.name;
            const price = parseFloat(button.dataset.price);
            
            addItemToCart(id, name, price);
        });
    });

    if (cartItemsList) {
        cartItemsList.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-item');
            if (removeBtn) {
                const id = removeBtn.dataset.id;
                cart = cart.filter(item => item.id !== id); // Оставляем все товары, кроме удаляемого
                updateCartUI(); // Перерисовываем корзину и сохраняем изменения
            }
        });
    }

    if (addressForm) {
        addressForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = addressForm.querySelector('input').value;
            alert(`Адрес "${input}" успешно проверен! Доставка в эту зону займет около 40 минут.`);
            addressForm.reset();
        });
    }

    updateCartUI();
});
