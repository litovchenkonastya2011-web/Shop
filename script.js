// ============================
// КОШИК
// ============================

let cart = [];


function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    openCart();
}


function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    let total = 0;


    cart.forEach((item, index) => {

        total += item.price;

        const element = document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `
            <span>${item.name}</span>

            <span>
                ${item.price.toLocaleString("uk-UA")} ₴

                <button
                    onclick="removeFromCart(${index})"
                    style="
                        background:none;
                        border:0;
                        color:#aaa;
                        margin-left:10px;
                    "
                >
                    ×
                </button>
            </span>
        `;

        cartItems.appendChild(element);
    });


    cartTotal.textContent =
        total.toLocaleString("uk-UA");
}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


function openCart() {

    document
        .getElementById("cart-modal")
        .classList.add("active");
}


function closeCart() {

    document
        .getElementById("cart-modal")
        .classList.remove("active");
}


// Закриття кошика при кліку поза ним

document
    .getElementById("cart-modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeCart();
        }

    });


// ============================
// ФОРМА ПІДПИСКИ
// ============================

const subscribeForm =
    document.getElementById("subscribe-form");


subscribeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const message =
        document.getElementById("subscribe-message");


    if (email) {

        message.textContent =
            "Дякуємо! Ти приєднався до CRUX.";

        subscribeForm.reset();

    }

});


// ============================
// МОБІЛЬНЕ МЕНЮ
// ============================

function toggleMenu() {

    const nav =
        document.querySelector(".nav");

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";

        nav.style.position = "absolute";
        nav.style.top = "70px";
        nav.style.left = "0";
        nav.style.right = "0";

        nav.style.background = "#050505";

        nav.style.padding = "25px";

        nav.style.flexDirection = "column";
    }
}


// ============================
// АНІМАЦІЯ ПОЯВИ
// ============================

const cards =
    document.querySelectorAll(
        ".category-card, .product-card"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition =
        "opacity .6s ease, transform .6s ease";

    observer.observe(card);

});