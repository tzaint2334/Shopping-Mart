/* =====================================================
   NOVAMART PREMIUM JAVASCRIPT
===================================================== */


/* ================= PRODUCTS ================= */

const products = [

    {
        id: 1,
        name: "UltraSound Pro",
        category: "electronics",
        price: 79.99,
        oldPrice: 119.99,
        rating: 4.9,
        badge: "HOT",
        icon: "fa-headphones"
    },

    {
        id: 2,
        name: "Smart Watch X",
        category: "electronics",
        price: 69.99,
        oldPrice: 99.99,
        rating: 4.8,
        badge: "NEW",
        icon: "fa-clock"
    },

    {
        id: 3,
        name: "Pro Gaming Keyboard",
        category: "electronics",
        price: 59.99,
        oldPrice: 79.99,
        rating: 4.7,
        badge: "SALE",
        icon: "fa-keyboard"
    },

    {
        id: 4,
        name: "Premium Sneakers",
        category: "fashion",
        price: 64.99,
        oldPrice: 89.99,
        rating: 4.9,
        badge: "TOP",
        icon: "fa-shoe-prints"
    },

    {
        id: 5,
        name: "Urban Hoodie",
        category: "fashion",
        price: 39.99,
        oldPrice: 54.99,
        rating: 4.6,
        badge: "SALE",
        icon: "fa-shirt"
    },

    {
        id: 6,
        name: "Travel Backpack",
        category: "fashion",
        price: 49.99,
        oldPrice: 69.99,
        rating: 4.8,
        badge: "NEW",
        icon: "fa-backpack"
    },

    {
        id: 7,
        name: "Luxury Perfume",
        category: "beauty",
        price: 59.99,
        oldPrice: 79.99,
        rating: 4.9,
        badge: "PREMIUM",
        icon: "fa-spray-can-sparkles"
    },

    {
        id: 8,
        name: "Glow Skin Kit",
        category: "beauty",
        price: 34.99,
        oldPrice: 49.99,
        rating: 4.7,
        badge: "NEW",
        icon: "fa-spa"
    },

    {
        id: 9,
        name: "Modern Table Lamp",
        category: "home",
        price: 29.99,
        oldPrice: 39.99,
        rating: 4.6,
        badge: "HOT",
        icon: "fa-lightbulb"
    },

    {
        id: 10,
        name: "Smart Coffee Maker",
        category: "home",
        price: 89.99,
        oldPrice: 119.99,
        rating: 4.9,
        badge: "TOP",
        icon: "fa-mug-hot"
    },

    {
        id: 11,
        name: "Fitness Dumbbells",
        category: "sports",
        price: 42.99,
        oldPrice: 55.99,
        rating: 4.7,
        badge: "SALE",
        icon: "fa-dumbbell"
    },

    {
        id: 12,
        name: "Classic Wrist Watch",
        category: "accessories",
        price: 74.99,
        oldPrice: 94.99,
        rating: 4.9,
        badge: "PREMIUM",
        icon: "fa-gem"
    }

];


/* ================= STATE ================= */

let cart =
    JSON.parse(
        localStorage.getItem("novaCart")
    ) || [];


let wishlist =
    JSON.parse(
        localStorage.getItem("novaWishlist")
    ) || [];


let activeCategory = "all";

let searchTerm = "";

let discount = 0;


/* ================= DOM ================= */

const productGrid =
    document.getElementById("productGrid");

const cartCount =
    document.getElementById("cartCount");

const wishlistCount =
    document.getElementById("wishlistCount");

const cartDrawer =
    document.getElementById("cartDrawer");

const cartItems =
    document.getElementById("cartItems");

const cartSubtotal =
    document.getElementById("cartSubtotal");

const overlay =
    document.getElementById("overlay");

const toastContainer =
    document.getElementById("toastContainer");


/* ================= STORAGE ================= */

function saveData() {

    localStorage.setItem(
        "novaCart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "novaWishlist",
        JSON.stringify(wishlist)
    );

}


/* ================= FORMAT ================= */

function money(value) {

    return `$${value.toFixed(2)}`;

}


/* ================= STARS ================= */

function stars(rating) {

    let html = "";

    for (let i = 1; i <= 5; i++) {

        html +=
            i <= Math.round(rating)
                ? `<i class="fa-solid fa-star"></i>`
                : `<i class="fa-regular fa-star"></i>`;

    }

    return html;

}


/* ================= FILTER ================= */

function getFilteredProducts() {

    let result = [...products];


    if (activeCategory !== "all") {

        result =
            result.filter(
                product =>
                    product.category ===
                    activeCategory
            );

    }


    if (searchTerm) {

        result =
            result.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(
                        searchTerm.toLowerCase()
                    )

                ||

                product.category
                    .toLowerCase()
                    .includes(
                        searchTerm.toLowerCase()
                    )

            );

    }


    return result;

}


/* ================= RENDER PRODUCTS ================= */

function renderProducts(list = getFilteredProducts()) {

    productGrid.innerHTML = "";


    const noProducts =
        document.getElementById(
            "noProducts"
        );


    if (!list.length) {

        noProducts.classList.add("show");

        return;

    }


    noProducts.classList.remove("show");


    list.forEach(product => {

        const favorite =
            wishlist.includes(product.id);


        const card =
            document.createElement("article");


        card.className =
            "product-card";


        card.innerHTML = `

            <div class="product-card-image">

                <span class="product-badge">
                    ${product.badge}
                </span>


                <div class="product-placeholder">

                    <i class="fa-solid ${product.icon}">
                    </i>

                </div>


                <div class="product-actions">

                    <button
                        class="product-action ${
                            favorite ? "active" : ""
                        }"
                        data-action="wishlist"
                        data-id="${product.id}"
                    >

                        <i class="${
                            favorite
                                ? "fa-solid"
                                : "fa-regular"
                        } fa-heart"></i>

                    </button>


                    <button
                        class="product-action"
                        data-action="view"
                        data-id="${product.id}"
                    >

                        <i class="fa-solid fa-eye"></i>

                    </button>

                </div>

            </div>


            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>


                <h3 class="product-name">
                    ${product.name}
                </h3>


                <div class="product-rating">

                    ${stars(product.rating)}

                    <span>
                        ${product.rating}
                    </span>

                </div>


                <div class="product-bottom">

                    <div class="product-price">

                        ${money(product.price)}

                        <span class="old-price">
                            ${money(product.oldPrice)}
                        </span>

                    </div>


                    <button
                        class="add-cart-btn"
                        data-action="cart"
                        data-id="${product.id}"
                    >

                        <i class="fa-solid fa-plus"></i>

                    </button>

                </div>

            </div>

        `;


        productGrid.appendChild(card);

    });

}


/* ================= ADD CART ================= */

function addToCart(id) {

    const existing =
        cart.find(item =>
            item.id === id
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id,
            quantity: 1

        });

    }


    saveData();

    updateCart();

    const product =
        products.find(
            product => product.id === id
        );


    showToast(
        `${product.name} added to cart`,
        "success"
    );

}


/* ================= UPDATE CART ================= */

function updateCart() {

    const count =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    const total =
        cart.reduce(
            (sum, item) => {

                const product =
                    products.find(
                        product =>
                            product.id === item.id
                    );


                return sum +
                    (
                        product
                            ? product.price *
                              item.quantity
                            : 0
                    );

            },
            0
        );


    cartCount.textContent =
        count;


    cartSubtotal.textContent =
        money(total);


    renderCart();

    updateShipping(total);

}


/* ================= CART RENDER ================= */

function renderCart() {

    if (!cart.length) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <h3>Your cart is empty</h3>

                <p>
                    Start adding your favorite products.
                </p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const product =
            products.find(
                product =>
                    product.id === item.id
            );


        const element =
            document.createElement("div");


        element.className =
            "cart-item";


        element.innerHTML = `

            <div class="cart-item-image">

                <i class="fa-solid ${product.icon}">
                </i>

            </div>


            <div>

                <h4>
                    ${product.name}
                </h4>

                <div class="cart-item-price">
                    ${money(product.price)}
                </div>


                <div class="quantity-control">

                    <button
                        data-cart="minus"
                        data-id="${product.id}"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        data-cart="plus"
                        data-id="${product.id}"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="remove-item"
                data-cart="remove"
                data-id="${product.id}"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        cartItems.appendChild(element);

    });

}


/* ================= CART ACTIONS ================= */

cartItems.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest("button");


        if (!button) return;


        const id =
            Number(button.dataset.id);


        const action =
            button.dataset.cart;


        const item =
            cart.find(
                item => item.id === id
            );


        if (!item) return;


        if (action === "plus") {

            item.quantity++;

        }


        if (action === "minus") {

            item.quantity--;

            if (item.quantity <= 0) {

                cart =
                    cart.filter(
                        item =>
                            item.id !== id
                    );

            }

        }


        if (action === "remove") {

            cart =
                cart.filter(
                    item =>
                        item.id !== id
                );

        }


        saveData();

        updateCart();

    }
);


/* ================= SHIPPING ================= */

function updateShipping(total) {

    const limit = 50;

    const percent =
        Math.min(
            (total / limit) * 100,
            100
        );


    document.getElementById(
        "progressFill"
    ).style.width =
        `${percent}%`;


    const message =
        document.getElementById(
            "shippingMessage"
        );


    if (total >= limit) {

        message.textContent =
            "🎉 Free shipping unlocked!";

    } else {

        message.textContent =
            `Add ${money(limit-total)} to unlock free shipping 🚚`;

    }

}


/* ================= WISHLIST ================= */

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist =
            wishlist.filter(
                item => item !== id
            );

        showToast(
            "Removed from wishlist",
            "success"
        );

    } else {

        wishlist.push(id);

        showToast(
            "Added to wishlist ❤️",
            "success"
        );

    }


    saveData();

    updateWishlist();

    renderProducts();

}


function updateWishlist() {

    wishlistCount.textContent =
        wishlist.length;

}


/* ================= PRODUCT ACTIONS ================= */

productGrid.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest("button");


        if (!button) return;


        const id =
            Number(button.dataset.id);


        const action =
            button.dataset.action;


        if (action === "cart") {

            addToCart(id);

        }


        if (action === "wishlist") {

            toggleWishlist(id);

        }


        if (action === "view") {

            openQuickView(id);

        }

    }
);


/* ================= FILTER BUTTONS ================= */

document
    .querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".filter-btn"
                    )
                    .forEach(btn =>
                        btn.classList.remove(
                            "active"
                        )
                    );


                button.classList.add(
                    "active"
                );


                activeCategory =
                    button.dataset.filter;


                renderProducts();

            }
        );

    });


/* ================= CATEGORY CARDS ================= */

document
    .querySelectorAll(".category-card")
    .forEach(card => {

        card.addEventListener(
            "click",
            () => {

                activeCategory =
                    card.dataset.category;


                document
                    .querySelectorAll(
                        ".filter-btn"
                    )
                    .forEach(btn => {

                        btn.classList.toggle(
                            "active",
                            btn.dataset.filter ===
                                activeCategory
                        );

                    });


                document
                    .getElementById("products")
                    .scrollIntoView({
                        behavior: "smooth"
                    });


                renderProducts();

            }
        );

    });


/* ================= SORT ================= */

document
    .getElementById("sortProducts")
    .addEventListener(
        "change",
        event => {

            const value =
                event.target.value;


            let result =
                getFilteredProducts();


            if (value === "low-high") {

                result.sort(
                    (a,b) =>
                        a.price - b.price
                );

            }


            if (value === "high-low") {

                result.sort(
                    (a,b) =>
                        b.price - a.price
                );

            }


            if (value === "rating") {

                result.sort(
                    (a,b) =>
                        b.rating - a.rating
                );

            }


            renderProducts(result);

        }
    );


/* ================= CART OPEN ================= */

document
    .getElementById("cartBtn")
    .addEventListener(
        "click",
        () => {

            cartDrawer.classList.add(
                "show"
            );

            overlay.classList.add(
                "show"
            );

            document.body.style.overflow =
                "hidden";

        }
    );


/* ================= CART CLOSE ================= */

function closeCart() {

    cartDrawer.classList.remove(
        "show"
    );

    overlay.classList.remove(
        "show"
    );

    document.body.style.overflow =
        "";

}


document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        closeCart
    );


overlay.addEventListener(
    "click",
    closeCart
);


/* ================= SEARCH ================= */

const searchOverlay =
    document.getElementById(
        "searchOverlay"
    );


const searchInput =
    document.getElementById(
        "searchInput"
    );


document
    .getElementById("searchBtn")
    .addEventListener(
        "click",
        () => {

            searchOverlay.classList.add(
                "show"
            );

            setTimeout(
                () =>
                    searchInput.focus(),
                200
            );

        }
    );


document
    .getElementById("closeSearch")
    .addEventListener(
        "click",
        () => {

            searchOverlay.classList.remove(
                "show"
            );

        }
    );


searchInput.addEventListener(
    "input",
    event => {

        searchTerm =
            event.target.value.trim();


        renderProducts();

    }
);


/* ================= QUICK VIEW ================= */

function openQuickView(id) {

    const product =
        products.find(
            product => product.id === id
        );


    const modal =
        document.getElementById(
            "quickViewModal"
        );


    document.getElementById(
        "quickViewContent"
    ).innerHTML = `

        <div class="quick-view-content">

            <div class="quick-view-image">

                <i class="fa-solid ${product.icon}">
                </i>

            </div>


            <div class="quick-view-details">

                <span class="product-category">
                    ${product.category}
                </span>

                <h2>
                    ${product.name}
                </h2>


                <div class="product-rating">

                    ${stars(product.rating)}

                    <span>
                        ${product.rating}
                    </span>

                </div>


                <p>
                    Premium quality ${
                        product.name
                    } designed for modern
                    lifestyles and everyday comfort.
                    Experience exceptional quality
                    at an amazing price.
                </p>


                <div class="quick-view-price">

                    ${money(product.price)}

                </div>


                <button
                    class="primary-btn"
                    id="quickAdd"
                >

                    Add to Cart

                    <i class="fa-solid fa-cart-plus">
                    </i>

                </button>

            </div>

        </div>

    `;


    modal.classList.add("show");


    document
        .getElementById("quickAdd")
        .onclick = () => {

            addToCart(id);

            modal.classList.remove(
                "show"
            );

        };

}


/* ================= MODAL CLOSE ================= */

document
    .getElementById("closeQuickView")
    .onclick = () => {

        document
            .getElementById("quickViewModal")
            .classList.remove("show");

    };


/* ================= WISHLIST MODAL ================= */

document
    .getElementById("wishlistBtn")
    .addEventListener(
        "click",
        () => {

            renderWishlist();

            document
                .getElementById("wishlistModal")
                .classList.add("show");

        }
    );


function renderWishlist() {

    const container =
        document.getElementById(
            "wishlistItems"
        );


    if (!wishlist.length) {

        container.innerHTML = `

            <div class="empty-cart">

                <i class="fa-regular fa-heart"></i>

                <h3>
                    Wishlist is empty
                </h3>

                <p>
                    Save products you love.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        `<div class="wishlist-list"></div>`;


    const list =
        container.querySelector(
            ".wishlist-list"
        );


    wishlist.forEach(id => {

        const product =
            products.find(
                product => product.id === id
            );


        const item =
            document.createElement("div");


        item.className =
            "wishlist-item";


        item.innerHTML = `

            <div class="wishlist-item-image">

                <i class="fa-solid ${product.icon}">
                </i>

            </div>


            <div class="wishlist-item-info">

                <h4>
                    ${product.name}
                </h4>

                <span>
                    ${money(product.price)}
                </span>

            </div>


            <button
                class="add-cart-btn"
                data-wish-cart="${id}"
            >

                <i class="fa-solid fa-cart-plus"></i>

            </button>


            <button
                class="remove-item"
                data-wish-remove="${id}"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        list.appendChild(item);

    });

}


document
    .getElementById("closeWishlist")
    .onclick = () => {

        document
            .getElementById("wishlistModal")
            .classList.remove("show");

    };


document
    .getElementById("wishlistItems")
    .addEventListener(
        "click",
        event => {

            const cartButton =
                event.target.closest(
                    "[data-wish-cart]"
                );


            const removeButton =
                event.target.closest(
                    "[data-wish-remove]"
                );


            if (cartButton) {

                addToCart(
                    Number(
                        cartButton.dataset
                            .wishCart
                    )
                );

            }


            if (removeButton) {

                toggleWishlist(
                    Number(
                        removeButton.dataset
                            .wishRemove
                    )
                );

                renderWishlist();

            }

        }
    );


/* ================= CHECKOUT ================= */

document
    .getElementById("checkoutBtn")
    .addEventListener(
        "click",
        () => {

            if (!cart.length) {

                showToast(
                    "Your cart is empty",
                    "error"
                );

                return;

            }


            updateCheckoutTotal();


            document
                .getElementById(
                    "checkoutModal"
                )
                .classList.add("show");

        }
    );


function updateCheckoutTotal() {

    const subtotal =
        cart.reduce(
            (sum,item) => {

                const product =
                    products.find(
                        p => p.id === item.id
                    );


                return sum +
                    product.price *
                    item.quantity;

            },
            0
        );


    document
        .getElementById("checkoutTotal")
        .textContent =
        money(
            Math.max(
                subtotal - discount,
                0
            )
        );

}


document
    .getElementById("closeCheckout")
    .onclick = () => {

        document
            .getElementById(
                "checkoutModal"
            )
            .classList.remove("show");

    };


/* ================= COUPON ================= */

document
    .getElementById("applyCoupon")
    .addEventListener(
        "click",
        () => {

            const input =
                document.getElementById(
                    "couponInput"
                );


            const code =
                input.value
                    .trim()
                    .toUpperCase();


            const subtotal =
                cart.reduce(
                    (sum,item) => {

                        const product =
                            products.find(
                                p =>
                                    p.id ===
                                    item.id
                            );


                        return sum +
                            product.price *
                            item.quantity;

                    },
                    0
                );


            if (code === "WELCOME20") {

                discount =
                    subtotal * .20;


                showToast(
                    "20% discount applied 🎉",
                    "success"
                );


                updateCheckoutTotal();

            }

            else if (code === "SAVE10") {

                discount =
                    subtotal * .10;


                showToast(
                    "10% discount applied 🎉",
                    "success"
                );


                updateCheckoutTotal();

            }

            else {

                discount = 0;

                showToast(
                    "Invalid coupon code",
                    "error"
                );

            }

        }
    );


/* ================= ORDER ================= */

document
    .getElementById("checkoutForm")
    .addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const orderId =
                "NM-" +
                Math.floor(
                    100000 +
                    Math.random() *
                    900000
                );


            document
                .getElementById("orderId")
                .textContent =
                orderId;


            cart = [];

            discount = 0;


            saveData();

            updateCart();


            document
                .getElementById(
                    "checkoutModal"
                )
                .classList.remove(
                    "show"
                );


            document
                .getElementById(
                    "successModal"
                )
                .classList.add(
                    "show"
                );


            event.target.reset();

        }
    );


/* ================= SUCCESS ================= */

document
    .getElementById("continueShopping")
    .onclick = () => {

        document
            .getElementById(
                "successModal"
            )
            .classList.remove("show");

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };


/* ================= PROMO COPY ================= */

document
    .getElementById("promoBtn")
    .addEventListener(
        "click",
        () => {

            navigator.clipboard
                .writeText("WELCOME20")
                .then(() => {

                    showToast(
                        "WELCOME20 copied 🎟️",
                        "success"
                    );

                });

        }
    );


/* ================= HERO DEAL ================= */

document
    .getElementById("heroDealBtn")
    .onclick = () => {

        document
            .getElementById("deals")
            .scrollIntoView({
                behavior: "smooth"
            });

    };


/* ================= DARK / LIGHT MODE ================= */

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


const savedTheme =
    localStorage.getItem(
        "novaTheme"
    );


if (savedTheme === "light") {

    document.body.classList.add(
        "light-mode"
    );

}


function updateThemeIcon() {

    const icon =
        themeBtn.querySelector("i");


    if (
        document.body.classList.contains(
            "light-mode"
        )
    ) {

        icon.className =
            "fa-solid fa-moon";

    } else {

        icon.className =
            "fa-solid fa-sun";

    }

}


updateThemeIcon();


themeBtn.onclick = () => {

    document.body.classList.toggle(
        "light-mode"
    );


    const light =
        document.body.classList.contains(
            "light-mode"
        );


    localStorage.setItem(
        "novaTheme",
        light
            ? "light"
            : "dark"
    );


    updateThemeIcon();


    showToast(
        light
            ? "Light theme activated ☀️"
            : "Dark theme activated 🌙",
        "success"
    );

};


/* ================= MOBILE MENU ================= */

const menuBtn =
    document.getElementById(
        "menuBtn"
    );


const mobileNav =
    document.getElementById(
        "mobileNav"
    );


menuBtn.onclick = () => {

    mobileNav.classList.toggle(
        "show"
    );


    const icon =
        menuBtn.querySelector("i");


    icon.className =
        mobileNav.classList.contains("show")
            ? "fa-solid fa-xmark"
            : "fa-solid fa-bars";

};


document
    .querySelectorAll(".mobile-nav a")
    .forEach(link => {

        link.onclick = () => {

            mobileNav.classList.remove(
                "show"
            );

            menuBtn
                .querySelector("i")
                .className =
                "fa-solid fa-bars";

        };

    });


/* ================= TOAST ================= */

function showToast(message,type="success") {

    const toast =
        document.createElement("div");


    toast.className =
        `toast ${type}`;


    toast.innerHTML = `

        <i class="fa-solid ${
            type === "error"
                ? "fa-circle-exclamation"
                : "fa-circle-check"
        }"></i>

        <span>
            ${message}
        </span>

    `;


    toastContainer.appendChild(
        toast
    );


    setTimeout(() => {

        toast.classList.add(
            "hide"
        );


        setTimeout(
            () => toast.remove(),
            300
        );

    },2500);

}


/* ================= MOUSE GLOW ================= */

const mouseGlow =
    document.querySelector(
        ".mouse-glow"
    );


window.addEventListener(
    "mousemove",
    event => {

        mouseGlow.style.left =
            `${event.clientX}px`;


        mouseGlow.style.top =
            `${event.clientY}px`;

    }
);


/* ================= SCROLL TOP ================= */

const scrollTop =
    document.getElementById(
        "scrollTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            scrollTop.classList.add(
                "show"
            );

        } else {

            scrollTop.classList.remove(
                "show"
            );

        }

    }
);


scrollTop.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


/* ================= ESCAPE KEY ================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeCart();

            searchOverlay.classList.remove(
                "show"
            );


            document
                .querySelectorAll(".modal")
                .forEach(modal =>
                    modal.classList.remove(
                        "show"
                    )
                );

        }

    }
);


/* ================= INITIALIZE ================= */

renderProducts();

updateCart();

updateWishlist();
