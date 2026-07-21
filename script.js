/*=========================================
        MOBILE NAVIGATION
=========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

}

/*=========================================
        CLOSE MENU AFTER CLICK
=========================================*/

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navbar) {

            navbar.classList.remove("active");

        }

    });

});

/*=========================================
        STICKY HEADER
=========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (header) {

        if (window.scrollY > 50) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    }

});

/*=========================================
        PASSWORD TOGGLE
=========================================*/

const togglePassword = document.getElementById("togglePassword");
const passwordField = document.getElementById("password");

if (togglePassword && passwordField) {

    togglePassword.addEventListener("click", () => {

        if (passwordField.type === "password") {

            passwordField.type = "text";

            togglePassword.classList.remove("fa-eye");
            togglePassword.classList.add("fa-eye-slash");

        } else {

            passwordField.type = "password";

            togglePassword.classList.remove("fa-eye-slash");
            togglePassword.classList.add("fa-eye");

        }

    });

}

/*=========================================
        GALLERY LIGHTBOX
=========================================*/

const galleryImages = document.querySelectorAll(".gallery-card img");

let lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <span class="close-lightbox">&times;</span>
    <img src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeBtn = lightbox.querySelector(".close-lightbox");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImage.src = image.src;

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

    }

});

/*=========================================
        FADE-UP ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});
/*=========================================
        ORDER QUANTITY FUNCTIONS
=========================================*/

function increase(button) {

    let input = button.parentElement.querySelector("input");

    let value = parseInt(input.value);

    input.value = value + 1;

    calculateTotal();

}

function decrease(button) {

    let input = button.parentElement.querySelector("input");

    let value = parseInt(input.value);

    if (value > 0) {

        input.value = value - 1;

    }

    calculateTotal();

}

/*=========================================
          CALCULATE TOTAL PRICE
=========================================*/

function calculateTotal() {

    let total = 0;

    const cards = document.querySelectorAll(".order-card");

    cards.forEach(card => {

        const quantity = parseInt(
            card.querySelector("input").value
        );

        let priceText = card.querySelector("h4").innerText;

        let price = parseInt(
            priceText.replace("₹", "")
        );

        total += quantity * price;

    });

    const totalPrice = document.getElementById("totalPrice");

    if (totalPrice) {

        totalPrice.innerHTML = "₹" + total;

    }

}

/*=========================================
           PLACE ORDER
=========================================*/

function placeOrder() {

    alert(
        "🎉 Thank you for your order!\n\nYour delicious coffee and food will be prepared shortly.\n\nHave a wonderful day!"
    );

}

/*=========================================
        FORM SUBMISSION
=========================================*/

document.querySelectorAll("form").forEach(form => {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Submitted Successfully!");

        form.reset();

    });

});

/*=========================================
       BACK TO TOP BUTTON
=========================================*/

const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================
      NEWSLETTER VALIDATION
=========================================*/

const newsletterForms = document.querySelectorAll(".newsletter form");

newsletterForms.forEach(form => {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = form.querySelector("input").value.trim();

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        alert("🎉 Thank you for subscribing!");

        form.reset();

    });

});

/*=========================================
        SIMPLE LOADER EFFECT
=========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.6s ease";

        document.body.style.opacity = "1";

    }, 100);

});

/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log(
    "%cWelcome to CafeCorner ☕",
    "color:#6F4E37;font-size:20px;font-weight:bold;"
);

console.log(
    "Website developed using HTML, CSS & JavaScript."
);