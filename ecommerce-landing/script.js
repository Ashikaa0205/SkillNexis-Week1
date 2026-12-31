let cartCount = 0;

const cartDisplay = document.getElementById("cartCount");

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;

        cartDisplay.textContent = cartCount;

        alert("Product added to cart!");
    });
});