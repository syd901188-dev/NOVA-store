// ======================================
// NOVA PRODUCTS
// ======================================

const products = [

    {
        id: 1,
        name: "Oversized T-Shirt",
        price: 35,
        category: "shirts",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        description: "Premium oversized t-shirt designed for everyday streetwear."
    },

    {
        id: 2,
        name: "Black Hoodie",
        price: 65,
        category: "hoodies",
        image: "https://images.unsplash.com/photo-1710182240446-8ae8c223e135?auto=format&fit=crop&w=700&q=80",
        description: "A comfortable black hoodie with a modern streetwear look."
    },

    {
        id: 3,
        name: "Cargo Pants",
        price: 55,
        category: "pants",
        image: "https://blacktailor.com/cdn/shop/files/X100BlackVadim1_deb43cbc-29dd-4080-9ae7-abbceb20475e.jpg?v=1780099324&width=1000",
        description: "Urban cargo pants with a relaxed fit and practical pockets."
    },

    {
        id: 4,
        name: "Streetwear Jacket",
        price: 89,
        category: "jackets",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
        description: "A stylish jacket made for a bold streetwear outfit."
    }

];


// ======================================
// CART SYSTEM
// ======================================

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];

const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const cartCount = document.getElementById("cartCount");


function saveCart() {

    localStorage.setItem("novaCart", JSON.stringify(cart));

}


function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your bag is empty.</p>';

    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const info = document.createElement("div");

        const name = document.createElement("h4");

        name.textContent = item.name;

        const size = document.createElement("p");

        size.textContent = "Size: " + item.size;

        const quantity = document.createElement("p");

        quantity.textContent = "Quantity: " + item.quantity;

        const price = document.createElement("strong");

        price.textContent =
            "$" + (item.price * item.quantity).toFixed(2);

        info.append(name, size, quantity, price);

        const remove = document.createElement("button");

        remove.className = "remove-item";

        remove.textContent = "REMOVE";

        remove.addEventListener("click", () => {

            cart.splice(index, 1);

            updateCart();

        });

        div.append(info, remove);

        cartItems.appendChild(div);

    });

    cartTotal.textContent = "$" + total.toFixed(2);

    cartCount.textContent = count;

    saveCart();

}


function addToCart(product, size, quantity) {

    const existingItem = cart.find(item =>
        item.id === product.id &&
        item.size === size
    );

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            size: size,

            quantity: quantity

        });

    }

    updateCart();

}


// ======================================
// OPEN AND CLOSE CART
// ======================================

function openCart() {

    cartOverlay.classList.add("active");

}


document.getElementById("openCart").addEventListener("click", openCart);


document.getElementById("closeCart").addEventListener("click", () => {

    cartOverlay.classList.remove("active");

});


cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("active");

    }

});


// ======================================
// ADD PRODUCT DIRECTLY
// ======================================

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const product = products.find(p => p.id === id);

        addToCart(product, "M", 1);

        openCart();

    });

});


// ======================================
// PRODUCT DETAILS
// ======================================

const productModal = document.getElementById("productModal");

const detailsImage = document.getElementById("detailsImage");

const detailsName = document.getElementById("detailsName");

const detailsPrice = document.getElementById("detailsPrice");

const detailsDescription = document.getElementById("detailsDescription");

const productQty = document.getElementById("productQty");

const sizeButtons = document.querySelectorAll(".size-btn");

let selectedProduct = null;

let selectedSize = "M";

let selectedQuantity = 1;


function openProductDetails(product) {

    selectedProduct = product;

    detailsImage.src = product.image;

    detailsName.textContent = product.name;

    detailsPrice.textContent = "$" + product.price.toFixed(2);

    detailsDescription.textContent = product.description;

    selectedSize = "M";

    selectedQuantity = 1;

    productQty.textContent = "1";

    sizeButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.textContent.trim() === "M"
        );

    });

    productModal.classList.add("active");

}


// OPEN DETAILS BUTTONS

document.querySelectorAll(".view-details").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const product = products.find(p => p.id === id);

        openProductDetails(product);

    });

});


// CLOSE DETAILS

document.getElementById("closeProduct").addEventListener("click", () => {

    productModal.classList.remove("active");

});


productModal.addEventListener("click", event => {

    if (event.target === productModal) {

        productModal.classList.remove("active");

    }

});


// SELECT SIZE

sizeButtons.forEach(button => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedSize = button.textContent.trim();

    });

});


// QUANTITY

document.getElementById("increaseQty").addEventListener("click", () => {

    if (selectedQuantity < 10) {

        selectedQuantity++;

        productQty.textContent = selectedQuantity;

    }

});


document.getElementById("decreaseQty").addEventListener("click", () => {

    if (selectedQuantity > 1) {

        selectedQuantity--;

        productQty.textContent = selectedQuantity;

    }

});


// ADD FROM DETAILS

document.getElementById("detailsAddCart").addEventListener("click", () => {

    if (!selectedProduct) return;

    addToCart(
        selectedProduct,
        selectedSize,
        selectedQuantity
    );

    productModal.classList.remove("active");

    openCart();

});


// ======================================
// WISHLIST SYSTEM
// ======================================

let wishlist = JSON.parse(localStorage.getItem("novaWishlist")) || [];

const wishlistOverlay = document.getElementById("wishlistOverlay");

const wishlistItems = document.getElementById("wishlistItems");

const wishlistCount = document.getElementById("wishlistCount");


function saveWishlist() {

    localStorage.setItem(
        "novaWishlist",
        JSON.stringify(wishlist)
    );

}


function isInWishlist(id) {

    return wishlist.some(item => item.id === Number(id));

}


function toggleWishlist(id) {

    const product = products.find(p => p.id === Number(id));

    if (!product) return;

    if (isInWishlist(id)) {

        wishlist = wishlist.filter(item => item.id !== Number(id));

    } else {

        wishlist.push(product);

    }

    saveWishlist();

    updateWishlist();

}


function updateWishlistButtons() {

    document.querySelectorAll(".wishlist-btn").forEach(button => {

        const id = Number(button.dataset.id);

        if (isInWishlist(id)) {

            button.classList.add("active");

            button.textContent = "♥ ADDED TO WISHLIST";

        } else {

            button.classList.remove("active");

            button.textContent = "♡ ADD TO WISHLIST";

        }

    });

}


function updateWishlist() {

    wishlistItems.innerHTML = "";

    wishlistCount.textContent = wishlist.length;

    if (wishlist.length === 0) {

        wishlistItems.innerHTML =
            '<p class="empty-wishlist">Your wishlist is empty ♡</p>';

    }

    wishlist.forEach(product => {

        const item = document.createElement("div");

        item.className = "wishlist-item";

        const image = document.createElement("img");

        image.src = product.image;

        image.alt = product.name;

        const info = document.createElement("div");

        info.className = "wishlist-item-info";

        const name = document.createElement("h4");

        name.textContent = product.name;

        const price = document.createElement("p");

        price.textContent = "$" + product.price.toFixed(2);

        const addButton = document.createElement("button");

        addButton.className = "wishlist-add-cart";

        addButton.textContent = "ADD TO BAG";

        addButton.addEventListener("click", () => {

            addToCart(product, "M", 1);

            openCart();

        });

        const removeButton = document.createElement("button");

        removeButton.className = "wishlist-remove";

        removeButton.textContent = "REMOVE";

        removeButton.addEventListener("click", () => {

            toggleWishlist(product.id);

        });

        info.append(
            name,
            price,
            addButton,
            removeButton
        );

        item.append(image, info);

        wishlistItems.appendChild(item);

    });

    updateWishlistButtons();

}


// WISHLIST BUTTON EVENTS

document.addEventListener("click", event => {

    const button = event.target.closest(".wishlist-btn");

    if (!button) return;

    toggleWishlist(button.dataset.id);

});


// OPEN WISHLIST

document.getElementById("openWishlist").addEventListener("click", () => {

    updateWishlist();

    wishlistOverlay.classList.add("active");

});


// CLOSE WISHLIST

document.getElementById("closeWishlist").addEventListener("click", () => {

    wishlistOverlay.classList.remove("active");

});


wishlistOverlay.addEventListener("click", event => {

    if (event.target === wishlistOverlay) {

        wishlistOverlay.classList.remove("active");

    }

});


// ======================================
// SEARCH, FILTER AND SORT
// ======================================

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const sortProducts = document.getElementById("sortProducts");

const productsGrid = document.getElementById("productsGrid");

const noProducts = document.getElementById("noProducts");


function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const categoryValue = categoryFilter.value;

    const sortValue = sortProducts.value;

    let filtered = [...products];

    filtered = filtered.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            product.category === categoryValue;

        return matchesName && matchesCategory;

    });


    if (sortValue === "low") {

        filtered.sort((a, b) => a.price - b.price);

    }

    if (sortValue === "high") {

        filtered.sort((a, b) => b.price - a.price);

    }

    if (sortValue === "name") {

        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }


    productsGrid.innerHTML = "";

    noProducts.hidden = filtered.length !== 0;


    filtered.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";


        const imageDiv = document.createElement("div");

        imageDiv.className = "product-image";


        const img = document.createElement("img");

        img.src = product.image;

        img.alt = product.name;


        imageDiv.appendChild(img);


        const info = document.createElement("div");

        info.className = "product-info";


        const name = document.createElement("h3");

        name.textContent = product.name;


        const price = document.createElement("p");

        price.textContent = "$" + product.price.toFixed(2);


        const addButton = document.createElement("button");

        addButton.className = "add-btn";

        addButton.textContent = "ADD +";


        addButton.addEventListener("click", () => {

            addToCart(product, "M", 1);

            openCart();

        });


        const detailsButton = document.createElement("button");

        detailsButton.className = "view-details";

        detailsButton.textContent = "VIEW DETAILS ↗";


        detailsButton.addEventListener("click", () => {

            openProductDetails(product);

        });


        const wishlistButton = document.createElement("button");

        wishlistButton.className = "wishlist-btn";

        wishlistButton.dataset.id = product.id;

        wishlistButton.textContent = "♡ ADD TO WISHLIST";


        info.append(
            name,
            price,
            addButton,
            detailsButton,
            wishlistButton
        );


        card.append(imageDiv, info);

        productsGrid.appendChild(card);

    });


    updateWishlistButtons();

}


// SEARCH EVENTS

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

sortProducts.addEventListener("change", filterProducts);


// ======================================
// CHECKOUT DEMO
// ======================================

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your bag is empty!");

        return;

    }

    alert("Thank you for shopping with NOVA!");

});


// ======================================
// INITIALIZE WEBSITE
// ======================================

updateCart();

updateWishlist();
