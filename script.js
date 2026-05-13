// Login Validation
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Login Successful!");
});

// Registration Validation
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Registration Successful!");
});

// Add to Cart Button
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Product Added to Cart!");
    });
});