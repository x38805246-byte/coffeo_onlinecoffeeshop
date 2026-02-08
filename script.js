document.addEventListener("DOMContentLoaded", () => {

  function scrollToSection(id) {
    const element = document.getElementById(id);
    if(element){
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Nav clicks
  document.getElementById("nav-products").onclick = (e) => { e.preventDefault(); scrollToSection("products"); };
  document.getElementById("nav-offers").onclick = (e) => { e.preventDefault(); scrollToSection("products"); };
  document.getElementById("nav-process").onclick =
  document.getElementById("nav-packing").onclick =
  document.getElementById("nav-about").onclick = (e) => { e.preventDefault(); scrollToSection("process"); };

  // Hero buttons
  document.getElementById("exploreBtn").onclick =
  document.getElementById("exploreBtn2").onclick = () => { scrollToSection("products"); };

  // Login buttons
  document.getElementById("loginBtnHero").onclick =
  document.getElementById("loginBtnTop").onclick = () => { scrollToSection("footer"); };

  // ======= Cart Functionality =======
  const cartBtn = document.getElementById("cartBtn");
  const productButtons = document.querySelectorAll(".product-card button");

  const cartDropdown = document.createElement("div");
  cartDropdown.className = "cart-dropdown";
  cartDropdown.innerHTML = "<p class='empty-msg'>Cart is empty</p>";
  document.body.appendChild(cartDropdown);

  let cart = [];

  // ======= Bottom-Center Notification =======
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #6b3f2a;
    color: #fff;
    padding: 12px 25px;
    border-radius: 25px;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: all 0.5s ease;
    z-index: 10000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  `;
  document.body.appendChild(notification);

  function showNotification(text) {
    notification.textContent = text;
    notification.style.display = "flex";

    // Trigger fade-in and slide-up
    setTimeout(() => {
      notification.style.opacity = "1";
      notification.style.transform = "translateX(-50%) translateY(0)";
    }, 10);

    // Fade out after 1.5s
    setTimeout(() => {
      notification.style.opacity = "0";
      notification.style.transform = "translateX(-50%) translateY(20px)";
    }, 1500);

    // Hide completely after animation
    setTimeout(() => {
      notification.style.display = "none";
    }, 2000);
  }

  // Toggle cart dropdown
  cartBtn.addEventListener("click", () => {
    cartDropdown.classList.toggle("show");
    renderCart();
  });

  // Add product to cart
  productButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.querySelector("h4").textContent;
      const price = card.querySelector("span").textContent;

      cart.push({ name, price });
      renderCart();
      cartDropdown.classList.add("show"); // Show cart
      showNotification(`"${name}" added to cart`);
    });
  });

  // Render cart items
  function renderCart() {
    cartDropdown.innerHTML = "";
    if(cart.length === 0){
      cartDropdown.innerHTML = "<p class='empty-msg'>Cart is empty</p>";
      return;
    }

    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <span>${item.name} - ${item.price}</span>
        <button data-index="${index}">Remove</button>
      `;
      cartDropdown.appendChild(div);
    });

    // Remove button
    cartDropdown.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-index");
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

});

