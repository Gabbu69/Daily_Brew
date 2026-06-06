// ===== MENU DATA =====
const menuItems = [
  // Coffee
  { name: "Classic Espresso", desc: "Rich, bold, and smooth — the heart of every great cup.", price: "₱85", category: "coffee", img: "images/espresso.png" },
  { name: "Café Latte", desc: "Silky steamed milk meets our signature espresso.", price: "₱110", category: "coffee", img: "images/espresso.png" },
  { name: "Caramel Macchiato", desc: "Vanilla, caramel, espresso — a sweet symphony.", price: "₱130", category: "coffee", img: "images/iced-coffee.png" },
  { name: "Iced Americano", desc: "Crisp and refreshing, perfect for warm days.", price: "₱95", category: "coffee", img: "images/iced-coffee.png" },
  { name: "Spanish Latte", desc: "Creamy condensed milk with bold espresso.", price: "₱120", category: "coffee", img: "images/espresso.png" },
  { name: "Mocha", desc: "Rich chocolate blended with espresso and steamed milk.", price: "₱125", category: "coffee", img: "images/iced-coffee.png" },

  // Non-Coffee
  { name: "Matcha Latte", desc: "Premium matcha whisked with creamy milk.", price: "₱130", category: "non-coffee", img: "images/iced-coffee.png" },
  { name: "Strawberry Milk", desc: "Sweet strawberry blended with fresh cold milk.", price: "₱110", category: "non-coffee", img: "images/iced-coffee.png" },
  { name: "Chocolate Milk", desc: "Classic rich chocolate with cold milk.", price: "₱100", category: "non-coffee", img: "images/iced-coffee.png" },
  { name: "Ube Latte", desc: "Filipino favorite — creamy purple yam latte.", price: "₱120", category: "non-coffee", img: "images/iced-coffee.png" },

  // Frappé
  { name: "Java Chip Frappé", desc: "Blended coffee with chocolate chips and cream.", price: "₱145", category: "frappe", img: "images/iced-coffee.png" },
  { name: "Cookies & Cream", desc: "Crushed cookies blended into creamy perfection.", price: "₱140", category: "frappe", img: "images/iced-coffee.png" },
  { name: "Caramel Frappé", desc: "Smooth caramel swirled into an icy blend.", price: "₱140", category: "frappe", img: "images/iced-coffee.png" },
  { name: "Mango Graham", desc: "Tropical mango with graham cracker crumbs.", price: "₱135", category: "frappe", img: "images/iced-coffee.png" },

  // Bites
  { name: "Butter Croissant", desc: "Flaky, buttery, and freshly baked every morning.", price: "₱75", category: "bites", img: "images/pastry.png" },
  { name: "Ham & Cheese Panini", desc: "Toasted panini with melted cheese and savory ham.", price: "₱120", category: "bites", img: "images/pastry.png" },
  { name: "Chocolate Chip Cookie", desc: "Warm, chewy, loaded with chocolate chips.", price: "₱55", category: "bites", img: "images/pastry.png" },
  { name: "Banana Bread", desc: "Moist, sweet, and perfectly spiced.", price: "₱65", category: "bites", img: "images/pastry.png" },
];

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Close mobile menu on link click
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// ===== MENU RENDERING =====
const menuGrid = document.getElementById("menuGrid");
const menuTabs = document.getElementById("menuTabs");

function renderMenu(category) {
  const filtered = menuItems.filter((item) => item.category === category);
  menuGrid.innerHTML = filtered
    .map(
      (item) => `
    <div class="menu-card">
      <div class="menu-card-image">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-card-content">
        <div class="item-name">${item.name}</div>
        <div class="item-desc">${item.desc}</div>
        <div class="item-price">${item.price}</div>
      </div>
    </div>
  `
    )
    .join("");
}

// Initial render
renderMenu("coffee");

// Tab switching
menuTabs.addEventListener("click", (e) => {
  if (e.target.classList.contains("menu-tab")) {
    menuTabs
      .querySelectorAll(".menu-tab")
      .forEach((t) => t.classList.remove("active"));
    e.target.classList.add("active");
    renderMenu(e.target.dataset.category);
  }
});

// ===== FAQ ACCORDION =====
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    
    // Close all others
    faqQuestions.forEach(q => {
      q.setAttribute("aria-expanded", "false");
      q.nextElementSibling.style.maxHeight = null;
    });

    // Toggle current
    if (!isExpanded) {
      question.setAttribute("aria-expanded", "true");
      const answer = question.nextElementSibling;
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// ===== BOOKING FORM =====
const bookingForm = document.getElementById("bookingForm");
const bookingSuccess = document.getElementById("bookingSuccess");
const bookAnotherBtn = document.getElementById("bookAnother");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // In a real app, you would send this data to a server or email API here.
    // We'll just show the success state.
    
    bookingForm.style.display = "none";
    bookingSuccess.style.display = "block";
    
    // Optional: scroll to success message
    bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

if (bookAnotherBtn) {
  bookAnotherBtn.addEventListener("click", () => {
    bookingForm.reset();
    bookingSuccess.style.display = "none";
    bookingForm.style.display = "block";
  });
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== SMOOTH SCROLL (fallback for older browsers) =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
