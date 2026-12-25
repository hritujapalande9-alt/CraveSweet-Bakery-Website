

/* =====================================
   CRAVESWEET - COMPLETE JAVASCRIPT
===================================== */

// 1. VARIABLES AND DATA TYPES

let customerName = "Hrituja";
let isBakeryOpen = true;
let selectedCake = null;

console.log("Welcome to CraveSweet!");
console.log("Customer:", customerName);
console.log("Bakery Open:", isBakeryOpen);
console.log("Selected Cake:", selectedCake);


// 2. CAKE ARRAY

let cakes = [
    { name: "Premium Chocolate Cake", price: 499 },
    { name: "Creamy ButterScotch Cake", price: 599 },
    { name: "Fresh BlueBerry Cake", price: 699 },
    { name: "PineApple Cake", price: 699 },
    { name: "Mousse Cake", price: 899 },
    { name: "RasMalai Cake", price: 999 },
    { name: "Dripping Biscoff Cake", price: 1299 }
];

console.log("Available Cakes:", cakes);


// 3. CART ARRAY

let cart = [];


// 4. CREATE CART SECTION AUTOMATICALLY

let cartSection = document.createElement("section");

cartSection.id = "cart";
cartSection.style.padding = "30px";
cartSection.style.backgroundColor = "#FEE5CD";
cartSection.style.color = "#70452A";

let cartHeading = document.createElement("h1");
cartHeading.textContent = "Your Shopping Cart";

cartSection.appendChild(cartHeading);

let cartItems = document.createElement("div");
cartItems.id = "cart-items";

cartSection.appendChild(cartItems);

let cartTotal = document.createElement("h2");
cartTotal.id = "cart-total";
cartTotal.textContent = "Total: ₹0";

cartSection.appendChild(cartTotal);

let cartMessage = document.createElement("p");
cartMessage.id = "cart-message";

cartSection.appendChild(cartMessage);

let endingSection = document.querySelector(".ending");

endingSection.parentNode.insertBefore(cartSection, endingSection);


// 5. ADD TO CART FUNCTION

function addToCart(name, price) {

    let existingCake = cart.find(function(item) {
        return item.name === name;
    });

    if (existingCake) {
        existingCake.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    console.log(name + " added to cart!");

    displayCart();
}


// 6. DISPLAY CART FUNCTION

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let itemTotal = item.price * item.quantity;

        total = total + itemTotal;

        let itemDiv = document.createElement("div");

        let itemName = document.createElement("p");

        itemName.textContent =
            item.name + " × " + item.quantity +
            " = ₹" + itemTotal;

        itemDiv.appendChild(itemName);

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeFromCart(i);
        });

        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);
    }

    cartTotal.textContent = "Total: ₹" + total;

    if (cart.length === 0) {
        cartMessage.textContent = "Your cart is empty!";
    } else {
        cartMessage.textContent = "Thank you for shopping with us!";
    }

    console.log("Cart Total: ₹" + total);
}


// 7. REMOVE FROM CART FUNCTION

function removeFromCart(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}


// 8. CONNECT CAKE BUTTONS

let cakeCards = document.querySelectorAll(
    ".cake_variety, .cake_explore"
);

cakeCards.forEach(function(card) {

    let name = card.querySelector("h2").textContent;

    let button = card.querySelector("button");

    let price = Number(
        button.textContent.match(/\d+/)[0]
    );

    button.addEventListener("click", function() {

        addToCart(name, price);

    });

});


// 9. HERO BUTTONS

let heroButtons = document.querySelectorAll(".hero button");

heroButtons[0].addEventListener("click", function() {

    document.querySelector(".cake").scrollIntoView({
        behavior: "smooth"
    });

});

heroButtons[1].addEventListener("click", function() {

    document.querySelector(".extracakes").scrollIntoView({
        behavior: "smooth"
    });

});


// 10. NAVIGATION LINKS

let navLinks = document.querySelectorAll("nav a");

navLinks[0].href = "#";
navLinks[1].href = "#cake";
navLinks[2].href = "#cart";
navLinks[3].href = "#contact";

document.querySelector(".cake").id = "cake";
endingSection.id = "contact";


// 11. WELCOME MESSAGE

console.log("CraveSweet JavaScript is working!");
