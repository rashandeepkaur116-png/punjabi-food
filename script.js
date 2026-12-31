
let cart = [];
let total = 0;

function addCart(name, price) {

    cart.push({name: name, price: price});

    total = total + price;

    document.getElementById("cart-count").innerText =
    cart.length;

    showCart();

    alert(name + " added to your cart!");
}

function showCart() {

    let output = "";

    cart.forEach(function(item, index) {

        output += `<p>
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">
        Remove
        </button>
        </p>`;

    });

    document.getElementById("cart-items").innerHTML =
    output || "Your cart is empty.";

    document.getElementById("total").innerText = total;
}

function removeItem(index) {

    total = total - cart[index].price;

    cart.splice(index, 1);

    document.getElementById("cart-count").innerText =
    cart.length;

    showCart();
}

function searchFood() {

    let input = document.getElementById("search")
    .value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card) {

        let name = card.querySelector("h3")
        .innerText.toLowerCase();

        card.style.display =
        name.includes(input) ? "block" : "none";

    });
}

function checkout() {

    if(cart.length === 0) {
        alert("Please add some food to your cart!");
        return;
    }

    alert("Thank you for choosing Punjab Da Swad! Your total is ₹" + total);

}
