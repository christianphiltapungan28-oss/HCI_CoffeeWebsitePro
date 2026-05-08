const navlinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Open menu
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

// Close menu
menuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("show-mobile-menu");
});

navlinks.forEach(link => {
  link.addEventListener("click", () => menuOpenButton.click());
});


// scroll arrow
// GET GALLERY CONTAINER
const gallery = document.querySelector(".focus-gallary");

// GET BUTTONS
const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");

// SCROLL AMOUNT (adjust if too fast/slow)
const scrollStep = 300;

// SCROLL RIGHT →
rightArrow.addEventListener("click", () => {
  gallery.scrollBy({
    left: scrollStep,
    behavior: "smooth"
  });
});

// SCROLL LEFT ←
leftArrow.addEventListener("click", () => {
  gallery.scrollBy({
    left: -scrollStep,
    behavior: "smooth"
  });
});

// Add to cart functionality
const faders = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

faders.forEach(el => observer.observe(el));

//Animation scroll
// SELECT ALL FADE ELEMENTS
const fadeElements = document.querySelectorAll(".fade-in");

// SCROLL FUNCTION
function showOnScroll() {
  fadeElements.forEach((element) => {

    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // trigger animation
    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }
  });
}

// RUN ON SCROLL
window.addEventListener("scroll", showOnScroll);

// RUN ON LOAD
showOnScroll();

// Add to cart
/* =========================
   ADD TO CART SYSTEM
========================= */

const cart = [];
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartBox = document.querySelector(".cart-box");

const addButtons = document.querySelectorAll(".add-cart");

/* OPEN CART */
cartBox.addEventListener("click", () => {
  cartModal.classList.add("show");
});

/* CLOSE CART */
closeCart.addEventListener("click", () => {
  cartModal.classList.remove("show");
});

/* ADD PRODUCT */
addButtons.forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = parseInt(button.dataset.price);

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name,
        price,
        quantity: 1
      });
    }

    updateCart();

    button.innerText = "Added ✓";

    setTimeout(() => {
      button.innerText = "Add to Cart";
    }, 1000);

  });

});

/* UPDATE CART */
function updateCart() {

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {

    total += item.price * item.quantity;
    count += item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">

        <div class="item-info">
          <h4>${item.name}</h4>
          <p>₱${item.price}</p>
        </div>

        <div class="quantity-controls">
          <button onclick="decreaseQuantity(${index})">−</button>
          
          <span>${item.quantity}</span>
          
          <button onclick="increaseQuantity(${index})">+</button>
        </div>

      </div>
    `;

  });

  cartCount.innerText = count;
  cartTotal.innerText = total;

}

/* INCREASE */
function increaseQuantity(index) {
  cart[index].quantity++;
  updateCart();
}

/* DECREASE */
function decreaseQuantity(index) {

  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }

  updateCart();
}

/* PURCHASE */
document.querySelector(".purchase-btn")
.addEventListener("click", () => {

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Purchase Successful!");

  cart.length = 0;

  updateCart();

  cartModal.classList.remove("show");

});