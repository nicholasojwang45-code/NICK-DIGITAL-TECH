
/* =========================================
   DIGITAL TECH - MAIN JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MOBILE NAVIGATION
       ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mainNavigation = document.getElementById("mainNavigation");

    if (menuToggle && mainNavigation) {

        function closeMenu() {
            menuToggle.classList.remove("active");
            mainNavigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNavigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        mainNavigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
                menuToggle.focus();
            }

        });

        document.addEventListener("click", function (event) {

            if (
                !mainNavigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }

    /* =====================================
       2. AUTOMATIC COPYRIGHT YEAR
       ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

    /* =====================================
       3. WHATSAPP CONFIGURATION
       ===================================== */

    /*
       WhatsApp number format:

       Kenya example: 2547XXXXXXXX

       Do not include:
       - Plus sign
       - Spaces
       - Leading zero

    */

    const whatsappNumber = "254798728946";

    const whatsappMessage =
        "Hello Nicholas! I would like to inquire about your website development services.";

    function openWhatsApp() {

        if (!/^[1-9]\d{7,14}$/.test(whatsappNumber)) {

            alert("Please configure your WhatsApp number correctly.");

            return;

        }

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    }

    const whatsappButton =
        document.getElementById("whatsappButton");

    const contactWhatsapp =
        document.getElementById("contactWhatsapp");

    if (whatsappButton) {

        whatsappButton.addEventListener("click", openWhatsApp);

    }

    if (contactWhatsapp) {

        contactWhatsapp.addEventListener("click", openWhatsApp);

    }

    /* =====================================
       4. CONTACT FORM
       ===================================== */

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }

            const name =
                document.getElementById("fullName").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const service =
                document.getElementById("service").value;

            const message =
                document.getElementById("message").value.trim();

            if (!name || !email || !service || !message) {

                if (formMessage) {

                    formMessage.textContent =
                        "Please complete all fields before sending.";

                }

                return;

            }

            const recipient = "nicholasojwang45@gmail.com";

            const subject =
                "Digital Tech Website Inquiry - " + service;

            const body =
                "Hello Digital Tech,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Service Required: " + service + "\n\n" +
                "Message:\n" + message + "\n\n" +
                "Thank you.";

            const mailtoURL =
                "mailto:" + recipient +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            if (formMessage) {

                formMessage.textContent =
                    "Opening your email application. Please review and press Send to complete your inquiry.";

            }

            window.location.href = mailtoURL;

        });

    }

});