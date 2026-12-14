/*=========================================================
            NEXSCRIPT TECHNOLOGIES
                    script.js
=========================================================*/

/*=========================================
        STICKY NAVBAR SHADOW
=========================================*/

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 15px 40px rgba(0,0,0,0.12)";
        navbar.style.background = "rgba(255,255,255,0.98)";

    }

    else {

        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
        navbar.style.background = "rgba(255,255,255,0.95)";

    }

});

/*=========================================================
                SMOOTH SCROLL
=========================================================*/

function initializeSmoothScroll() {

    const links = document.querySelectorAll(
        '.nav-links a[href^="#"], .btn-primary[href^="#"], .btn-secondary[href^="#"]'
    );

    if (!links.length) return;

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                console.warn(
                    "Smooth scroll target not found:",
                    targetId
                );
                return;
            }

            e.preventDefault();

            const navbar = document.querySelector(".navbar");

            const navbarHeight =
                navbar ? navbar.offsetHeight : 80;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.pageYOffset -
                navbarHeight -
                20;

            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

            /* Update URL without jumping */

            if (history.pushState) {

                history.pushState(
                    null,
                    "",
                    targetId
                );

            }

        });

    });

}

/*=========================================
        ACTIVE MENU
=========================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

function setActiveMenu() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", setActiveMenu);
window.addEventListener("load", setActiveMenu);

/*=========================================
        SCROLL REVEAL
=========================================*/

const revealElements = document.querySelectorAll(

    ".service-card,.why-card,.vm-card,.founder-content,.about-content,.contact-box"

);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("animate");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.pageYOffset > 300) {

        if (topBtn) {

            topBtn.style.display = "block";

        }

    }

    else {

        if (topBtn) {

            topBtn.style.display = "none";

        }

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*=========================================
        IMAGE HOVER EFFECT
=========================================*/

const images = document.querySelectorAll("img");

images.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.03)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll(

    ".btn-primary,.btn-secondary,.btn-nav"

);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});

/*=========================================
        PROFESSIONAL LOADING SCREEN
=========================================*/

window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    if(!loader) return;

    setTimeout(function(){

        loader.classList.add("hide");

        setTimeout(function(){

            loader.remove();

        },800);

    },2200);

});

/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log("====================================");
console.log("NEXSCRIPT TECHNOLOGIES");
console.log("Innovate. Develop. Transform.");
console.log("Website Developed Successfully");
console.log("====================================");
/*=========================================
        SERVICES DROPDOWN
=========================================*/

const serviceButtons = document.querySelectorAll(".service-btn");

serviceButtons.forEach(function(button){

    button.addEventListener("click",function(){

        const currentCard = this.closest(".service-card");

        // Close all other cards

        document.querySelectorAll(".service-card").forEach(function(card){

            if(card !== currentCard){

                card.classList.remove("active");

                const btn = card.querySelector(".service-btn");

                if(btn){

                    btn.innerHTML='View Details <i class="fas fa-chevron-down"></i>';

                }

            }

        });

        // Toggle current card

        currentCard.classList.toggle("active");

        if(currentCard.classList.contains("active")){

            this.innerHTML='Hide Details <i class="fas fa-chevron-up"></i>';

        }

        else{

            this.innerHTML='View Details <i class="fas fa-chevron-down"></i>';

        }

    });

});


/*=========================================
        ANIMATED STATISTICS COUNTER
=========================================*/

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            const symbol = counter.dataset.symbol || "+";

            let count = 0;

            const increment = Math.max(1, Math.ceil(target / 80));

            function updateCounter(){

                count += increment;

                if(count < target){

                    counter.innerHTML = count;

                    requestAnimationFrame(updateCounter);

                }

                else{

                    counter.innerHTML = target + symbol;

                }

            }

            updateCounter();

            observer.unobserve(counter);

        }

    });

},{threshold:0.5});

counters.forEach(counter=>{

    observer.observe(counter);

});