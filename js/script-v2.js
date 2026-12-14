/*=========================================================
        NEXSCRIPT TECHNOLOGIES
        OFFICIAL WEBSITE
        SCRIPT V2.0
=========================================================*/

"use strict";

/*=========================================================
                INITIALIZATION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeNavbar();

    initializeSmoothScroll();

    initializeActiveMenu();

});

/*=========================================================
                STICKY NAVBAR
=========================================================*/

function initializeNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            navbar.classList.add("scrolled");

        }

        else {

            navbar.classList.remove("scrolled");

        }

    });

}

/*=========================================================
                SMOOTH SCROLL
=========================================================*/

function initializeSmoothScroll() {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

}

/*=========================================================
                ACTIVE MENU
=========================================================*/

function initializeActiveMenu() {

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    if (!sections.length || !navLinks.length) return;

    function updateMenu() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 180;

            const sectionBottom = sectionTop + section.offsetHeight;

            const scrollPosition = window.scrollY;

            if (

                scrollPosition >= sectionTop &&

                scrollPosition < sectionBottom

            ) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateMenu);

    updateMenu();

}

/*=========================================================
                CONSOLE MESSAGE
=========================================================*/

console.clear();

console.log("%cNEXSCRIPT TECHNOLOGIES",

"color:#0D3B8E;font-size:22px;font-weight:bold;");

console.log("%cInnovate. Develop. Transform.",

"color:#F4B53F;font-size:16px;");

console.log("%cWebsite Loaded Successfully",

"color:green;font-size:14px;");
/*=========================================================
                LOADING SCREEN
=========================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    // Keep loader visible for a short duration

    setTimeout(() => {

        loader.classList.add("hide");

        // Remove loader after fade animation

        setTimeout(() => {

            loader.remove();

        }, 800);

    }, 1800);

});

/*=========================================================*
*SCROLL REVEAL ANIMATION*
*=========================================================*/

function initializeScrollReveal() {

    const revealElements = document.querySelectorAll(`

        .hero-left,
        .hero-right,

        .about-content,

        .vm-card,

        .service-card,

        .why-card,

        .stat-box,

        .founder-wrapper,

        .project-card,

        .research-stat-card,

        .journal-card,

        .domain-card,

        .service-item,

        .internship-stat-card,
        .batch-card,
        .feature-card,
        .internship-cta,

        .training-stat-card,
        .training-card,
        .training-list div,
        .training-cta,

        .career-card,

        .feedback-card,
        .review-summary,
        .review-box,

        .faq-item,

        .contact-card,

        .footer-container

    `);


    if (!revealElements.length) return;


    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("animate");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {

            threshold: 0.15

        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initializeScrollReveal
);


/*=========================================================
                SCROLL TO TOP BUTTON
=========================================================*/

function initializeScrollTop() {

    const topBtn = document.getElementById("topBtn");

    if (!topBtn) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.classList.add("show");

        }

        else {

            topBtn.classList.remove("show");

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

document.addEventListener("DOMContentLoaded", initializeScrollTop);

/*=========================================================
                WINDOW SCROLL OPTIMIZATION
=========================================================*/

let scrollTimeout = null;

window.addEventListener("scroll", () => {

    if (scrollTimeout) return;

    scrollTimeout = requestAnimationFrame(() => {

        scrollTimeout = null;

    });

});

/*=========================================================
                SERVICES ACCORDION
=========================================================*/

function initializeServices() {

    const serviceButtons = document.querySelectorAll(".service-btn");

    if (!serviceButtons.length) return;

    serviceButtons.forEach(button => {

        button.addEventListener("click", function () {

            const currentCard = this.closest(".service-card");

            document.querySelectorAll(".service-card").forEach(card => {

                if (card !== currentCard) {

                    card.classList.remove("active");

                    const btn = card.querySelector(".service-btn");

                    if (btn) {

                        btn.innerHTML =
                            'View Details <i class="fas fa-chevron-down"></i>';

                    }

                }

            });

            currentCard.classList.toggle("active");

            if (currentCard.classList.contains("active")) {

                this.innerHTML =
                    'Hide Details <i class="fas fa-chevron-up"></i>';

            }

            else {

                this.innerHTML =
                    'View Details <i class="fas fa-chevron-down"></i>';

            }

        });

    });

}

document.addEventListener("DOMContentLoaded", initializeServices);

/*=========================================================
                ANIMATED COUNTERS
=========================================================*/

function initializeCounters() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let value = 0;

            const increment = Math.max(1, Math.ceil(target / 80));

            function updateCounter() {

                value += increment;

                if (value < target) {

                    counter.textContent = value;

                    requestAnimationFrame(updateCounter);

                }

                else {

                    counter.textContent = target;

                }

            }

            updateCounter();

            observer.unobserve(counter);

        });

    }, {

        threshold:0.4

    });

    counters.forEach(counter=>observer.observe(counter));

}

document.addEventListener(

    "DOMContentLoaded",

    initializeCounters

);


document.addEventListener("DOMContentLoaded", initializeCounters);

/*=========================================================
                FAQ ACCORDION
=========================================================*/

function initializeFAQ() {

    const faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) return;

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        if (!question) return;

        question.addEventListener("click", () => {

            faqItems.forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove("active");

                }

            });

            item.classList.toggle("active");

        });

    });

}

document.addEventListener("DOMContentLoaded", initializeFAQ);

/*=========================================================
                BUTTON RIPPLE EFFECT
=========================================================*/

function initializeButtons() {

    const buttons = document.querySelectorAll(

        ".btn-primary,.btn-secondary,.btn-nav,.service-btn"

    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "translateY(-4px)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translateY(0)";

        });

    });

}

document.addEventListener("DOMContentLoaded", initializeButtons);

/*=========================================================
                IMAGE HOVER EFFECT
=========================================================*/

function initializeImages() {

    const images = document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.03)";

        });

        image.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1)";

        });

    });

}

document.addEventListener("DOMContentLoaded", initializeImages);

/*=========================================================
                SCROLL PROGRESS BAR
=========================================================*/

function initializeScrollProgress() {

    const progressBar = document.createElement("div");

    progressBar.id = "scroll-progress";

    document.body.appendChild(progressBar);

    window.addEventListener("scroll", () => {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            (scrollTop / documentHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeScrollProgress

);

/*=========================================================
                CURSOR GLOW EFFECT
=========================================================*/

function initializeCursorGlow() {

    const glow = document.createElement("div");

    glow.id = "cursor-glow";

    document.body.appendChild(glow);

    document.addEventListener("mousemove", e => {

        glow.style.left = e.clientX + "px";

        glow.style.top = e.clientY + "px";

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeCursorGlow

);

/*=========================================================
                PAGE FADE ANIMATION
=========================================================*/

window.addEventListener("pageshow", () => {

    document.body.classList.add("page-loaded");

});

/*=========================================================*
*SECTION HOVER GLOW*
*=========================================================*/

function initializeSectionHover() {

    const cards = document.querySelectorAll(`

        .service-card,
        .why-card,
        .project-card,
        .publication-card,

        .internship-card,
        .batch-card,
        .feature-card,

        .training-card,
        .training-list div,

        .career-card,

        .feedback-card,
        .review-summary,
        .review-box

    `);


    if (!cards.length) return;


    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.boxShadow =
                "0 30px 70px rgba(13,59,142,.18)";

        });


        card.addEventListener("mouseleave", () => {

            card.style.boxShadow = "";

        });

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initializeSectionHover
);


/*=========================================================
                IMAGE PARALLAX
=========================================================*/

function initializeParallax() {

    const heroImage = document.querySelector(".hero-right img");

    if (!heroImage) return;

    window.addEventListener("mousemove", e => {

        const x =
            (window.innerWidth / 2 - e.clientX) / 40;

        const y =
            (window.innerHeight / 2 - e.clientY) / 40;

        heroImage.style.transform =
            `translate(${x}px, ${y}px)`;

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeParallax

);

/*=========================================================
                PAGE VISIBILITY
=========================================================*/

document.addEventListener(

    "visibilitychange",

    () => {

        if (document.hidden) {

            document.title = "Come Back | NexScript Technologies";

        }

        else {

            document.title =
                "NexScript Technologies | Innovate. Develop. Transform.";

        }

    }

);

/*=========================================================
                PERFORMANCE LOG
=========================================================*/

window.addEventListener("load", () => {

    const timing =
        performance.now().toFixed(0);

    console.log(

        "%cWebsite Loaded in " +

        timing +

        " ms",

        "color:#0D3B8E;font-weight:bold;"

    );

});

/*=========================================================
                HERO TYPING EFFECT
=========================================================*/

function initializeTypingEffect() {

    const typingElement = document.querySelector(".typing-text");

    if (!typingElement) return;

    const words = [

        "Artificial Intelligence",
        "Machine Learning",
        "Blockchain",
        "Cyber Security",
        "IoT Solutions",
        "Research Innovation"

    ];

    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;

    function type() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(type, 1500);

                return;

            }

        }

        else {

            typingElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(type, deleting ? 50 : 100);

    }

    type();

}

document.addEventListener(

    "DOMContentLoaded",

    initializeTypingEffect

);

/*=========================================================
                RIPPLE BUTTON EFFECT
=========================================================*/

function initializeRippleEffect() {

    const buttons = document.querySelectorAll(

        ".btn-primary,.btn-secondary,.btn-nav,.service-btn"

    );

    buttons.forEach(button => {

        button.addEventListener("click", function(e) {

            const ripple = document.createElement("span");

            ripple.className = "ripple";

            const rect = this.getBoundingClientRect();

            ripple.style.left =

                e.clientX - rect.left + "px";

            ripple.style.top =

                e.clientY - rect.top + "px";

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 700);

        });

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeRippleEffect

);

/*=========================================================
                HERO FLOAT ANIMATION
=========================================================*/

function initializeHeroAnimation() {

    const heroImage = document.querySelector(".hero-right img");

    if (!heroImage) return;

    let direction = 1;

    let position = 0;

    function animate() {

        position += 0.12 * direction;

        if (position > 15) direction = -1;

        if (position < -15) direction = 1;

        heroImage.style.transform =

            `translateY(${position}px)`;

        requestAnimationFrame(animate);

    }

    animate();

}

document.addEventListener(

    "DOMContentLoaded",

    initializeHeroAnimation

);

/*=========================================================
                FLOATING ELEMENTS
=========================================================*/

function initializeFloatingCards() {

const cards=document.querySelectorAll(

".service-card,\
.why-card,\
.project-card,\
.batch-card,\
.feature-card,\
.training-card,\
.journal-card"

);


    cards.forEach((card,index)=>{

        card.style.animationDelay =

            index * 0.12 + "s";

        card.classList.add("floating-card");

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeFloatingCards

);

/*=========================================================
                HERO BUTTON GLOW
=========================================================*/

function initializeButtonGlow(){

    const buttons=document.querySelectorAll(

        ".btn-primary,.btn-secondary"

    );

    buttons.forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            button.style.boxShadow=

            "0 0 35px rgba(13,59,142,.35)";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.boxShadow="";

        });

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeButtonGlow

);

/*=========================================================*
*RANDOM CARD ANIMATION*
*=========================================================*/

function initializeRandomAnimation() {

    const cards = document.querySelectorAll(`

        .service-card,
        .why-card,
        .project-card,

        .batch-card,
        .feature-card,

        .training-card,
        .training-list div,

        .journal-card,
        .domain-card,

        .career-card,

        .feedback-card,
        .review-summary,
        .review-box

    `);


    if (!cards.length) return;


    setInterval(() => {

        const random =
            Math.floor(Math.random() * cards.length);


        cards.forEach(card => {

            card.classList.remove("pulse-card");

        });


        if (cards[random]) {

            cards[random].classList.add(
                "pulse-card"
            );

        }

    }, 4000);

}


document.addEventListener(
    "DOMContentLoaded",
    initializeRandomAnimation
);


/*=========================================================
                MOBILE NAVIGATION
=========================================================*/

function initializeMobileMenu() {

    const menu = document.querySelector(".menu-toggle");

    const nav = document.querySelector(".nav-links");

    if (!menu || !nav) return;

    menu.addEventListener("click", () => {

        nav.classList.toggle("mobile-active");

        menu.classList.toggle("open");

        if(menu.classList.contains("open")){

            menu.innerHTML='<i class="fas fa-times"></i>';

        }

        else{

            menu.innerHTML='<i class="fas fa-bars"></i>';

        }

    });

    document.querySelectorAll(".nav-links a").forEach(link=>{

        link.addEventListener("click",()=>{

            nav.classList.remove("mobile-active");

            menu.classList.remove("open");

            menu.innerHTML='<i class="fas fa-bars"></i>';

        });

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeMobileMenu

);

/*=========================================================
                IMAGE LAZY LOADING
=========================================================*/

function initializeLazyLoading() {

    const images = document.querySelectorAll("img");

    if (!images.length) return;

    const imageObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const image = entry.target;

            const source = image.dataset.src;

            if (source) {

                image.src = source;

                image.removeAttribute("data-src");

            }

            image.classList.add("loaded");

            observer.unobserve(image);

        });

    }, {

        rootMargin: "100px"

    });

    images.forEach(image => {

        imageObserver.observe(image);

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeLazyLoading

);

/*=========================================================
                WINDOW RESIZE
=========================================================*/

function initializeResizeManager() {

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            console.log("Layout Updated");

        }, 200);

    });

}

document.addEventListener(

    "DOMContentLoaded",

    initializeResizeManager

);

/*=========================================================
                PERFORMANCE MONITOR
=========================================================*/

window.addEventListener("load", () => {

    const loadTime = performance.now();

    console.log(

        "%cPerformance : " +

        loadTime.toFixed(0) +

        " ms",

        "color:#0D3B8E;font-weight:bold;"

    );

});

/*=========================================================
                PAGE READY
=========================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("website-ready");

});

/*=========================================================*
*PAGE READY*
*=========================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("website-ready");

});

/*=========================================================*
* PART 13
* CLIENT TESTIMONIAL / REVIEW SYSTEM
*=========================================================*/

function initializeReviewSystem() {

    /*---------------------------------------------------------*
    * ELEMENTS
    *---------------------------------------------------------*/

    const modal = document.querySelector(".feedback-modal");

    const openButton = document.querySelector(".feedback-open-btn");

    const closeButton = document.querySelector(".feedback-close");

    const overlay = document.querySelector(".feedback-modal-overlay");

    const form = document.querySelector(".feedback-form");

    const ratingInput = document.querySelector(".rating-input");

    const ratingStars = document.querySelectorAll(
        ".rating-input i"
    );

    const reviewGrid = document.querySelector(".feedback-grid");

    const filters = document.querySelectorAll(
        ".review-filter"
    );


    /*---------------------------------------------------------*
    * IF REVIEW SYSTEM IS NOT PRESENT
    *---------------------------------------------------------*/

    if (!modal && !openButton) {

        return;

    }


    /*---------------------------------------------------------*
    * OPEN MODAL
    *---------------------------------------------------------*/

    if (openButton && modal) {

        openButton.addEventListener("click", (e) => {

            e.preventDefault();

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    }


    /*---------------------------------------------------------*
    * CLOSE MODAL FUNCTION
    *---------------------------------------------------------*/

    function closeReviewModal() {

        if (!modal) return;

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    /*---------------------------------------------------------*
    * CLOSE BUTTON
    *---------------------------------------------------------*/

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeReviewModal
        );

    }


    /*---------------------------------------------------------*
    * CLOSE BY CLICKING OUTSIDE
    *---------------------------------------------------------*/

    if (overlay) {

        overlay.addEventListener(
            "click",
            closeReviewModal
        );

    }


    /*---------------------------------------------------------*
    * CLOSE WITH ESCAPE KEY
    *---------------------------------------------------------*/

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            closeReviewModal();

        }

    });


    /*---------------------------------------------------------*
    * STAR RATING
    *---------------------------------------------------------*/

    let selectedRating = 0;


    if (ratingInput && ratingStars.length) {

        ratingStars.forEach((star, index) => {

            star.addEventListener("mouseenter", () => {

                ratingStars.forEach((item, i) => {

                    if (i <= index) {

                        item.classList.add("active");

                    }

                    else {

                        item.classList.remove("active");

                    }

                });

            });


            star.addEventListener("click", () => {

                selectedRating = index + 1;

                ratingStars.forEach((item, i) => {

                    if (i < selectedRating) {

                        item.classList.add("active");

                    }

                    else {

                        item.classList.remove("active");

                    }

                });

            });

        });


        ratingInput.addEventListener("mouseleave", () => {

            ratingStars.forEach((item, i) => {

                if (i < selectedRating) {

                    item.classList.add("active");

                }

                else {

                    item.classList.remove("active");

                }

            });

        });

    }


    /*---------------------------------------------------------*
    * REVIEW STORAGE
    *---------------------------------------------------------*/

    const STORAGE_KEY =
        "nexscript_client_reviews";


    function getStoredReviews() {

        try {

            return JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];

        }

        catch (error) {

            console.error(
                "Unable to read stored reviews.",
                error
            );

            return [];

        }

    }


    function saveReview(review) {

        const reviews = getStoredReviews();

        reviews.push(review);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(reviews)
        );

    }


    /*---------------------------------------------------------*
    * CREATE STAR HTML
    *---------------------------------------------------------*/

    function createStars(rating) {

        let stars = "";

        for (let i = 1; i <= 5; i++) {

            if (i <= rating) {

                stars +=
                    '<i class="fas fa-star"></i>';

            }

            else {

                stars +=
                    '<i class="far fa-star"></i>';

            }

        }

        return stars;

    }


    /*---------------------------------------------------------*
    * CREATE REVIEW CARD
    *---------------------------------------------------------*/

    function createReviewCard(review) {

        const card =
            document.createElement("div");

        card.className =
            "feedback-card user-review-card";

        card.dataset.category =
            review.category || "Other";


        const initials =
            review.name
                .split(" ")
                .map(word => word.charAt(0))
                .join("")
                .substring(0, 2)
                .toUpperCase();


        card.innerHTML = `

            <div class="feedback-top">

                <div class="feedback-icon">

                    <i class="fas fa-user"></i>

                </div>

                <div class="feedback-stars">

                    ${createStars(review.rating)}

                </div>

            </div>


            <i class="fas fa-quote-right quote-icon"></i>


            <p>

                ${escapeHTML(review.message)}

            </p>


            <div class="feedback-client">

                <div class="client-avatar">

                    ${escapeHTML(initials)}

                </div>

                <div>

                    <h4>

                        ${escapeHTML(review.name)}

                    </h4>

                    <span>

                        ${escapeHTML(review.role)}

                    </span>

                </div>

            </div>


            <div class="feedback-service">

                <i class="fas fa-tag"></i>

                ${escapeHTML(review.category)}

            </div>

        `;


        return card;

    }


    /*---------------------------------------------------------*
    * SECURITY - ESCAPE USER INPUT
    *---------------------------------------------------------*/

    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            value || "";

        return div.innerHTML;

    }


    /*---------------------------------------------------------*
    * LOAD SAVED REVIEWS
    *---------------------------------------------------------*/

    function loadStoredReviews() {

        if (!reviewGrid) return;

        const reviews =
            getStoredReviews();


        reviews.forEach(review => {

            const card =
                createReviewCard(review);

            reviewGrid.appendChild(card);

        });

    }


    loadStoredReviews();


    /*---------------------------------------------------------*
    * FORM SUBMISSION
    *---------------------------------------------------------*/

    if (form) {

        form.addEventListener("submit", (e) => {

            e.preventDefault();


            /*-------------------------------------------------*
            * GET FORM VALUES
            *-------------------------------------------------*/

            const nameInput =
                form.querySelector(
                    'input[name="name"]'
                );

            const roleInput =
                form.querySelector(
                    'input[name="role"]'
                );

            const categoryInput =
                form.querySelector(
                    'select[name="category"]'
                );

            const messageInput =
                form.querySelector(
                    'textarea[name="message"]'
                );


            const name =
                nameInput
                    ? nameInput.value.trim()
                    : "";


            const role =
                roleInput
                    ? roleInput.value.trim()
                    : "";


            const category =
                categoryInput
                    ? categoryInput.value
                    : "Other";


            const message =
                messageInput
                    ? messageInput.value.trim()
                    : "";


            /*-------------------------------------------------*
            * VALIDATION
            *-------------------------------------------------*/

            if (!name) {

                alert(
                    "Please enter your name."
                );

                if (nameInput) {

                    nameInput.focus();

                }

                return;

            }


            if (!role) {

                alert(
                    "Please enter your role or designation."
                );

                if (roleInput) {

                    roleInput.focus();

                }

                return;

            }


            if (!selectedRating) {

                alert(
                    "Please select a star rating."
                );

                return;

            }


            if (!message) {

                alert(
                    "Please write your feedback."
                );

                if (messageInput) {

                    messageInput.focus();

                }

                return;

            }


            if (message.length < 15) {

                alert(
                    "Please provide a little more detail in your feedback."
                );

                if (messageInput) {

                    messageInput.focus();

                }

                return;

            }


            /*-------------------------------------------------*
            * CREATE REVIEW OBJECT
            *-------------------------------------------------*/

            const review = {

                id:
                    Date.now(),

                name:
                    name,

                role:
                    role,

                category:
                    category,

                rating:
                    selectedRating,

                message:
                    message,

                date:
                    new Date().toISOString()

            };


            /*-------------------------------------------------*
            * SAVE REVIEW
            *-------------------------------------------------*/

            saveReview(review);


            /*-------------------------------------------------*
            * ADD REVIEW TO PAGE
            *-------------------------------------------------*/

            if (reviewGrid) {

                const card =
                    createReviewCard(review);

                reviewGrid.appendChild(card);

            }


            /*-------------------------------------------------*
            * SUCCESS MESSAGE
            *-------------------------------------------------*/

            const success =
                document.querySelector(
                    ".feedback-success"
                );


            if (success) {

                success.classList.add("show");

            }


            /*-------------------------------------------------*
            * RESET FORM
            *-------------------------------------------------*/

            form.reset();

            selectedRating = 0;


            ratingStars.forEach(star => {

                star.classList.remove(
                    "active"
                );

            });


            /*-------------------------------------------------*
            * CLOSE MODAL AFTER SUCCESS
            *-------------------------------------------------*/

            setTimeout(() => {

                closeReviewModal();

                if (success) {

                    success.classList.remove(
                        "show"
                    );

                }

            }, 2500);

        });

    }


    /*---------------------------------------------------------*
    * REVIEW FILTER
    *---------------------------------------------------------*/

    if (filters.length && reviewGrid) {

        filters.forEach(filter => {

            filter.addEventListener(
                "click",
                function() {

                    /*-----------------------------------------*
                    * ACTIVE BUTTON
                    *-----------------------------------------*/

                    filters.forEach(btn => {

                        btn.classList.remove(
                            "active"
                        );

                    });


                    this.classList.add(
                        "active"
                    );


                    /*-----------------------------------------*
                    * FILTER VALUE
                    *-----------------------------------------*/

                    const filterValue =
                        this.dataset.filter ||
                        this.textContent.trim();


                    /*-----------------------------------------*
                    * ALL CARDS
                    *-----------------------------------------*/

                    const cards =
                        reviewGrid.querySelectorAll(
                            ".feedback-card"
                        );


                    cards.forEach(card => {

                        const category =
                            card.dataset.category;


                        if (
                            filterValue === "all" ||
                            filterValue === "All" ||
                            !filterValue
                        ) {

                            card.classList.remove(
                                "hidden"
                            );

                        }

                        else if (
                            category === filterValue
                        ) {

                            card.classList.remove(
                                "hidden"
                            );

                        }

                        else {

                            card.classList.add(
                                "hidden"
                            );

                        }

                    });

                }
            );

        });

    }


    /*---------------------------------------------------------*
    * UPDATE REVIEW COUNT
    *---------------------------------------------------------*/

    function updateReviewCount() {

        const countElement =
            document.querySelector(
                ".review-count"
            );


        if (!countElement) return;


        const reviews =
            getStoredReviews();


        countElement.textContent =
            reviews.length;

    }


    updateReviewCount();


    /*---------------------------------------------------------*
    * UPDATE AVERAGE RATING
    *---------------------------------------------------------*/

    function updateAverageRating() {

        const ratingElement =
            document.querySelector(
                ".average-rating"
            );


        if (!ratingElement) return;


        const reviews =
            getStoredReviews();


        if (!reviews.length) {

            ratingElement.textContent =
                "5.0";

            return;

        }


        const total =
            reviews.reduce(
                (sum, review) =>
                    sum + Number(review.rating),
                0
            );


        const average =
            total / reviews.length;


        ratingElement.textContent =
            average.toFixed(1);

    }


    updateAverageRating();

}


/*=========================================================*
* INITIALIZE REVIEW SYSTEM
*=========================================================*/

document.addEventListener(
    "DOMContentLoaded",
    initializeReviewSystem
);

/*=========================================================*
* TECHNOLOGY TOPICS
*=========================================================*/

function initializeTechnologyTopics() {

    const cards = document.querySelectorAll(".technology-card");

    const details = document.getElementById("technologyDetails");

    const title = document.getElementById("technologyDetailsTitle");

    const description =
        document.getElementById("technologyDetailsDescription");

    const topicsContainer =
        document.getElementById("technologyTopics");

    const closeButton =
        document.getElementById("technologyClose");


    if (
        !cards.length ||
        !details ||
        !title ||
        !description ||
        !topicsContainer
    ) {
        return;
    }


    const technologyData = {


        /*=====================================================
        ARTIFICIAL INTELLIGENCE
        =====================================================*/

        ai: {

            title: "Artificial Intelligence",

            description:
                "Fundamentals and practical applications of Artificial Intelligence for intelligent systems and real-world problem solving.",

            topics: [

                "Introduction to Artificial Intelligence",

                "AI Fundamentals",

                "Intelligent Agents",

                "Problem Solving and Search",

                "Knowledge Representation",

                "Reasoning and Decision Making",

                "Natural Language Processing",

                "Computer Vision",

                "Expert Systems",

                "Generative AI Fundamentals",

                "AI Tools and Applications",

                "Real-World AI Projects"

            ]

        },


        /*=====================================================
        MACHINE LEARNING
        =====================================================*/

        ml: {

            title: "Machine Learning",

            description:
                "Practical Machine Learning concepts covering data preparation, model development, evaluation and deployment.",

            topics: [

                "Introduction to Machine Learning",

                "Supervised Learning",

                "Unsupervised Learning",

                "Regression",

                "Classification",

                "Clustering",

                "Linear Regression",

                "Logistic Regression",

                "Decision Trees",

                "Random Forest",

                "Support Vector Machine",

                "K-Nearest Neighbors",

                "Model Evaluation",

                "Feature Engineering",

                "Hyperparameter Tuning",

                "Machine Learning Projects"

            ]

        },


        /*=====================================================
        DEEP LEARNING
        =====================================================*/

        dl: {

            title: "Deep Learning",

            description:
                "Deep Learning training covering neural networks and modern architectures used in AI applications.",

            topics: [

                "Introduction to Deep Learning",

                "Artificial Neural Networks",

                "Perceptron",

                "Forward and Backpropagation",

                "Activation Functions",

                "Loss Functions",

                "Optimizers",

                "CNN",

                "RNN",

                "LSTM",

                "Transfer Learning",

                "Image Classification",

                "Natural Language Processing",

                "Deep Learning with TensorFlow",

                "Deep Learning with Keras",

                "Deep Learning Projects"

            ]

        },


        /*=====================================================
        PYTHON
        =====================================================*/

        python: {

            title: "Python",

            description:
                "Python programming from fundamentals to data science, automation and application development.",

            topics: [

                "Python Fundamentals",

                "Variables and Data Types",

                "Operators",

                "Conditional Statements",

                "Loops",

                "Functions",

                "Lists, Tuples and Dictionaries",

                "Strings",

                "Object-Oriented Programming",

                "Exception Handling",

                "File Handling",

                "Modules and Packages",

                "NumPy",

                "Pandas",

                "Matplotlib",

                "Data Visualization",

                "Scikit-learn",

                "Flask Basics",

                "Python Mini Projects"

            ]

        },


        /*=====================================================
        JAVA
        =====================================================*/

        java: {

            title: "Java",

            description:
                "Core and object-oriented Java programming with practical application development.",

            topics: [

                "Java Fundamentals",

                "Variables and Data Types",

                "Operators",

                "Conditional Statements",

                "Loops",

                "Arrays",

                "Methods",

                "Classes and Objects",

                "Inheritance",

                "Polymorphism",

                "Encapsulation",

                "Abstraction",

                "Interfaces",

                "Exception Handling",

                "Collections Framework",

                "File Handling",

                "JDBC",

                "Java Mini Projects"

            ]

        },


        /*=====================================================
        C PROGRAMMING
        =====================================================*/

        c: {

            title: "C Programming",

            description:
                "Fundamental and problem-solving oriented C programming for students and beginners.",

            topics: [

                "Introduction to C",

                "Variables and Data Types",

                "Operators",

                "Input and Output",

                "Conditional Statements",

                "Loops",

                "Arrays",

                "Strings",

                "Functions",

                "Pointers",

                "Structures",

                "Unions",

                "File Handling",

                "Dynamic Memory Allocation",

                "Searching and Sorting",

                "Data Structures Basics",

                "C Programming Projects"

            ]

        },


        /*=====================================================
        INTERNET OF THINGS
        =====================================================*/

        iot: {

            title: "Internet of Things",

            description:
                "IoT training covering sensors, microcontrollers, communication protocols, cloud integration and real-time applications.",

            topics: [

                "Introduction to IoT",

                "IoT Architecture",

                "Sensors and Actuators",

                "Arduino",

                "NodeMCU",

                "ESP8266",

                "ESP32",

                "Sensor Data Collection",

                "MQTT",

                "HTTP Communication",

                "REST APIs",

                "Cloud Integration",

                "IoT Security",

                "Real-Time Monitoring",

                "Smart Agriculture",

                "Smart Home",

                "IoT Projects"

            ]

        },


        /*=====================================================
        CLOUD COMPUTING
        =====================================================*/

        cloud: {

            title: "Cloud Computing",

            description:
                "Cloud computing concepts and practical exposure to modern cloud infrastructure and services.",

            topics: [

                "Introduction to Cloud Computing",

                "Cloud Service Models",

                "IaaS",

                "PaaS",

                "SaaS",

                "Public and Private Cloud",

                "Virtualization",

                "Cloud Storage",

                "Cloud Databases",

                "Cloud Security",

                "Serverless Computing",

                "Cloud Deployment",

                "Application Hosting",

                "Cloud-Based Projects"

            ]

        },


        /*=====================================================
        CYBER SECURITY
        =====================================================*/

        security: {

            title: "Cyber Security",

            description:
                "Fundamentals of cybersecurity, network protection, authentication, encryption and secure application practices.",

            topics: [

                "Introduction to Cyber Security",

                "Cyber Threats",

                "Malware",

                "Phishing",

                "Social Engineering",

                "Network Security",

                "Web Security",

                "Authentication",

                "Authorization",

                "Password Security",

                "Encryption",

                "AES",

                "RSA",

                "Hashing",

                "Firewalls",

                "Ethical Hacking Fundamentals",

                "Cyber Security Projects"

            ]

        },


        /*=====================================================
        BLOCKCHAIN
        =====================================================*/

        blockchain: {

            title: "Blockchain",

            description:
                "Blockchain fundamentals, decentralized applications, smart contracts and practical blockchain development.",

            topics: [

                "Introduction to Blockchain",

                "Distributed Ledger Technology",

                "Blocks and Transactions",

                "Hashing",

                "Consensus Mechanisms",

                "Proof of Work",

                "Proof of Stake",

                "Cryptocurrency Fundamentals",

                "Ethereum",

                "Smart Contracts",

                "Solidity",

                "Remix IDE",

                "Ganache",

                "MetaMask",

                "Web3.js",

                "Decentralized Applications",

                "Blockchain Projects"

            ]

        },


        /*=====================================================
        HTML5
        =====================================================*/

        html: {

            title: "HTML5",

            description:
                "Modern HTML5 development for creating structured, accessible and responsive web pages.",

            topics: [

                "HTML Fundamentals",

                "HTML Document Structure",

                "Headings and Paragraphs",

                "Links and Images",

                "Lists",

                "Tables",

                "Forms",

                "Input Elements",

                "Semantic HTML",

                "HTML5 Multimedia",

                "Audio and Video",

                "HTML5 APIs",

                "Accessibility Basics",

                "SEO-Friendly HTML",

                "Web Page Projects"

            ]

        },


        /*=====================================================
        CSS3
        =====================================================*/

        css: {

            title: "CSS3",

            description:
                "Modern CSS styling, responsive design, layouts, animations and professional UI development.",

            topics: [

                "CSS Fundamentals",

                "Selectors",

                "Colors and Typography",

                "Box Model",

                "Margins and Padding",

                "Positioning",

                "Flexbox",

                "CSS Grid",

                "Responsive Web Design",

                "Media Queries",

                "Transitions",

                "Animations",

                "Transforms",

                "Pseudo Classes",

                "CSS Variables",

                "Modern UI Design",

                "Responsive Projects"

            ]

        },


        /*=====================================================
        JAVASCRIPT
        =====================================================*/

        javascript: {

            title: "JavaScript",

            description:
                "JavaScript programming for interactive and dynamic web applications.",

            topics: [

                "JavaScript Fundamentals",

                "Variables",

                "Data Types",

                "Operators",

                "Conditional Statements",

                "Loops",

                "Functions",

                "Arrays",

                "Objects",

                "DOM Manipulation",

                "Events",

                "Form Validation",

                "ES6 Features",

                "Arrow Functions",

                "Promises",

                "Async/Await",

                "Fetch API",

                "Local Storage",

                "JavaScript Projects"

            ]

        },


        /*=====================================================
        REACTJS
        =====================================================*/

        react: {

            title: "ReactJS",

            description:
                "Modern React development for building reusable, responsive and interactive web applications.",

            topics: [

                "Introduction to ReactJS",

                "React Environment Setup",

                "JSX",

                "Components",

                "Functional Components",

                "Props",

                "State",

                "Event Handling",

                "Conditional Rendering",

                "Lists and Keys",

                "Forms",

                "React Hooks",

                "useState",

                "useEffect",

                "React Router",

                "API Integration",

                "CRUD Applications",

                "State Management",

                "Reusable Components",

                "React Project Development"

            ]

        },


        /*=====================================================
        NODEJS
        =====================================================*/

        node: {

            title: "NodeJS",

            description:
                "Backend development using NodeJS, Express and database integration.",

            topics: [

                "Introduction to NodeJS",

                "NodeJS Environment",

                "NPM",

                "Modules",

                "File System",

                "Events",

                "Asynchronous Programming",

                "ExpressJS",

                "Routing",

                "Middleware",

                "REST APIs",

                "Authentication",

                "JWT",

                "MongoDB Integration",

                "CRUD Operations",

                "API Testing",

                "Backend Project Development"

            ]

        },


        /*=====================================================
        MONGODB
        =====================================================*/

        mongodb: {

            title: "MongoDB",

            description:
                "NoSQL database development using MongoDB with practical database and application integration.",

            topics: [

                "Introduction to MongoDB",

                "NoSQL Concepts",

                "MongoDB Installation",

                "Databases and Collections",

                "Documents",

                "CRUD Operations",

                "Query Operators",

                "MongoDB Compass",

                "Indexes",

                "Aggregation",

                "Schema Design",

                "MongoDB with NodeJS",

                "MongoDB with Python",

                "Database Security",

                "MongoDB Projects"

            ]

        },


        /*=====================================================
        SQL
        =====================================================*/

        sql: {

            title: "SQL",

            description:
                "Relational database concepts and SQL programming for real-world data management.",

            topics: [

                "Database Fundamentals",

                "Relational Databases",

                "Tables",

                "Primary Keys",

                "Foreign Keys",

                "Constraints",

                "CREATE",

                "INSERT",

                "UPDATE",

                "DELETE",

                "SELECT",

                "WHERE",

                "GROUP BY",

                "ORDER BY",

                "JOINs",

                "Subqueries",

                "Views",

                "Stored Procedures",

                "Database Projects"

            ]

        },


        /*=====================================================
        GIT & GITHUB
        =====================================================*/

        git: {

            title: "Git & GitHub",

            description:
                "Version control and collaborative software development using Git and GitHub.",

            topics: [

                "Introduction to Git",

                "Version Control",

                "Git Installation",

                "Repositories",

                "git init",

                "git add",

                "git commit",

                "git status",

                "git push",

                "git pull",

                "Branches",

                "Merging",

                "Merge Conflicts",

                "GitHub Repositories",

                "Pull Requests",

                "Issues",

                "Collaboration",

                "Project Version Control"

            ]

        },


        /*=====================================================
        POWER BI
        =====================================================*/

        powerbi: {

            title: "Power BI",

            description:
                "Business intelligence and data visualization using Power BI for interactive reporting and decision making.",

            topics: [

                "Introduction to Power BI",

                "Power BI Desktop",

                "Data Import",

                "Data Cleaning",

                "Power Query",

                "Data Transformation",

                "Data Modeling",

                "Relationships",

                "DAX Fundamentals",

                "Calculated Columns",

                "Measures",

                "Charts and Visualizations",

                "Interactive Dashboards",

                "Filters and Slicers",

                "Drill Down",

                "Report Design",

                "Dashboard Development",

                "Power BI Projects"

            ]

        },


        /*=====================================================
        SPSS
        =====================================================*/

        spss: {

            title: "SPSS",

            description:
                "Statistical data analysis using SPSS for academic research, surveys and business analytics.",

            topics: [

                "Introduction to SPSS",

                "Data Entry",

                "Variable Definition",

                "Data Cleaning",

                "Descriptive Statistics",

                "Frequency Analysis",

                "Cross Tabulation",

                "Mean and Standard Deviation",

                "Correlation Analysis",

                "Regression Analysis",

                "t-Test",

                "ANOVA",

                "Chi-Square Test",

                "Reliability Analysis",

                "Cronbach's Alpha",

                "Factor Analysis",

                "Hypothesis Testing",

                "Statistical Interpretation",

                "Research Data Analysis"

            ]

        }

    };


    /*=====================================================
    CARD CLICK
    =====================================================*/

    cards.forEach(card => {

        card.addEventListener("click", () => {

            const technology =
                technologyData[card.dataset.tech];

            if (!technology) return;


            /* Remove active from all cards */

            cards.forEach(item => {

                item.classList.remove("active");

            });


            /* Add active */

            card.classList.add("active");


            /* Update title */

            title.textContent =
                technology.title;


            /* Update description */

            description.textContent =
                technology.description;


            /* Clear previous topics */

            topicsContainer.innerHTML = "";


            /* Add topics */

            technology.topics.forEach(topic => {

                const topicItem =
                    document.createElement("div");

                topicItem.className =
                    "technology-topic";

                topicItem.innerHTML = `

                    <i class="fas fa-check-circle"></i>

                    <span>${topic}</span>

                `;

                topicsContainer.appendChild(topicItem);

            });


            /* Show panel */

            details.classList.add("show");


            /* Scroll to panel */

            setTimeout(() => {

                details.scrollIntoView({

                    behavior: "smooth",

                    block: "nearest"

                });

            }, 100);

        });


        /* Keyboard accessibility */

        card.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                card.click();

            }

        });

    });


    /*=====================================================
    CLOSE BUTTON
    =====================================================*/

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            details.classList.remove("show");

            cards.forEach(card => {

                card.classList.remove("active");

            });

        });

    }

}


document.addEventListener(
    "DOMContentLoaded",
    initializeTechnologyTopics
);