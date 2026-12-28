
/* =========================================
   MAHESH DEVELOPER
   PROFESSIONAL PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   01. MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after clicking a link

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.textContent = "☰";

        });

    });

}



/* =========================================
   02. TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Aspiring Software Engineer",
        "Web Developer",
        "Programmer",
        "CSE Diploma Student"
    ];

    let wordIndex = 0;
    let charIndex = 0;

    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (isDeleting) {

            charIndex--;

        } else {

            charIndex++;

        }


        typingText.textContent =
            currentWord.substring(0, charIndex);


        let speed = isDeleting ? 45 : 100;


        // Pause after completing a word

        if (!isDeleting && charIndex === currentWord.length) {

            speed = 1500;

            isDeleting = true;

        }

        // Move to next word

        else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = 400;

        }


        setTimeout(typeEffect, speed);

    }


    // Start typing animation

    typeEffect();

}



/* =========================================
   03. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    // Fallback for older browsers

    revealElements.forEach(function (element) {

        element.classList.add("active");

    });

}



/* =========================================
   04. SMOOTH NAVIGATION
========================================= */

const allNavigationLinks = document.querySelectorAll(
    'a[href^="#"]'
);

allNavigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});



/* =========================================
   05. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            alert("Please fill all required fields.");

            return;

        }


        const recipient = "your-email@example.com";

        const mailSubject = encodeURIComponent(
            subject || "Portfolio Contact Message"
        );

        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


        const mailURL =
            "mailto:" + recipient +
            "?subject=" + mailSubject +
            "&body=" + mailBody;


        window.location.href = mailURL;

    });

}



/* =========================================
   06. CURRENT YEAR
========================================= */

const yearElement = document.querySelector(".footer p:nth-of-type(2)");

if (yearElement) {

    yearElement.textContent =
        "© " + new Date().getFullYear() +
        " MAHESH DEVELOPER. All Rights Reserved.";

}



/* =========================================
   END OF MAHESH DEVELOPER JAVASCRIPT
========================================= */
