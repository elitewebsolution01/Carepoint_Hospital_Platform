/* ==========================================================
   CAREPOINT HOSPITAL WEBSITE
   MAIN JAVASCRIPT FILE
   ----------------------------------------------------------
   This file controls:
   1. Shared navigation and footer
   2. Mobile navigation menu
   3. Demo form submissions
   4. Demo portal role selection
   5. Scroll reveal animations

   Keep each feature in its own function to make the code
   easier to read, test and update.
   ========================================================== */


/* ----------------------------------------------------------
   1. WAIT UNTIL THE HTML DOCUMENT IS READY
   ---------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
    // Add the same navigation and footer to all website pages.
    createWebsiteHeader();
    createWebsiteFooter();

    // Activate interactive features.
    setupMobileMenu();
    setupDemoForms();
    setupDemoPortalLogin();
    setupScrollAnimations();
});


/* ----------------------------------------------------------
   2. CREATE THE SHARED WEBSITE HEADER
   ---------------------------------------------------------- */

function createWebsiteHeader() {
    // Find the empty header container in the HTML page.
    const headerContainer = document.getElementById("site-header");

    // Stop if the current page does not have that container.
    if (!headerContainer) {
        return;
    }

    // Read the current file name to highlight the active link.
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // Keep the navigation links in one easy-to-edit list.
    const navigationLinks = [
        { label: "Home", file: "index.html" },
        { label: "About", file: "about.html" },
        { label: "Services", file: "services.html" },
        { label: "Doctors", file: "doctors.html" },
        { label: "Contact", file: "contact.html" }
    ];

    // Turn each navigation item into an HTML link.
    const navigationHTML = navigationLinks.map(function (link) {
        const activeClass = currentPage === link.file ? "active" : "";

        return `
            <a href="${link.file}" class="${activeClass}">
                ${link.label}
            </a>
        `;
    }).join("");

    // Insert the complete navigation into the page.
    headerContainer.innerHTML = `
        <header class="site-header">
            <nav class="navbar">
                <a class="brand" href="index.html">
                    <span class="brand-symbol">+</span>
                    <span>CarePoint Hospital</span>
                </a>

                <button
                    class="menu-toggle"
                    id="menu-toggle"
                    type="button"
                    aria-label="Open navigation menu"
                    aria-expanded="false"
                >
                    ☰
                </button>

                <div class="nav-links" id="nav-links">
                    ${navigationHTML}
                    <a href="appointment.html">Appointments</a>
                    <a class="button button-primary" href="login.html">Portal login</a>
                </div>
            </nav>
        </header>
    `;
}


/* ----------------------------------------------------------
   3. CREATE THE SHARED WEBSITE FOOTER
   ---------------------------------------------------------- */

function createWebsiteFooter() {
    // Find the footer container in the current page.
    const footerContainer = document.getElementById("site-footer");

    if (!footerContainer) {
        return;
    }

    // Use the current year so the copyright date stays updated.
    const currentYear = new Date().getFullYear();

    footerContainer.innerHTML = `
        <footer class="site-footer">
            <div class="footer-inner">
                <div>
                    <a class="brand" href="index.html">
                        <span class="brand-symbol">+</span>
                        <span>CarePoint Hospital</span>
                    </a>
                    <p>Care with respect. Support with compassion.</p>
                    <p>© ${currentYear} CarePoint Hospital. Demo project.</p>
                </div>

                <div class="footer-links">
                    <a href="services.html">Services</a>
                    <a href="doctors.html">Doctors</a>
                    <a href="appointment.html">Appointments</a>
                    <a href="contact.html">Contact</a>
                    <a href="patient-dashboard.html">Patient portal</a>
                </div>
            </div>
        </footer>
    `;
}


/* ----------------------------------------------------------
   4. SET UP THE MOBILE NAVIGATION MENU
   ---------------------------------------------------------- */

function setupMobileMenu() {
    // Select the menu button and the list of navigation links.
    const menuButton = document.getElementById("menu-toggle");
    const navigationMenu = document.getElementById("nav-links");

    // Both elements must exist before we add a click event.
    if (!menuButton || !navigationMenu) {
        return;
    }

    // Open or close the menu when the button is clicked.
    menuButton.addEventListener("click", function () {
        const menuIsOpen = navigationMenu.classList.toggle("open");

        // Update accessibility information for screen readers.
        menuButton.setAttribute("aria-expanded", String(menuIsOpen));

        // Change the button symbol to match the menu state.
        menuButton.textContent = menuIsOpen ? "✕" : "☰";
    });
}


/* ----------------------------------------------------------
   5. HANDLE DEMONSTRATION FORM SUBMISSIONS
   ---------------------------------------------------------- */

function setupDemoForms() {
    // Each item connects a form ID to its local storage key
    // and the message shown after a successful demo submission.
    const formSettings = [
        {
            formId: "contact-form",
            storageKey: "carePointDemoMessages",
            successMessage: "Demo enquiry saved in this browser."
        },
        {
            formId: "appointment-form",
            storageKey: "carePointDemoAppointments",
            successMessage: "Demo request saved. This is not an appointment confirmation."
        }
    ];

    // Set up each form using the same reusable process.
    formSettings.forEach(function (settings) {
        const form = document.getElementById(settings.formId);

        // Skip forms that do not appear on this page.
        if (!form) {
            return;
        }

        form.addEventListener("submit", function (event) {
            // Prevent the browser from reloading the page.
            event.preventDefault();

            // Read the values entered into the form fields.
            const formData = new FormData(form);
            const submittedData = Object.fromEntries(formData.entries());

            // Read previous demo submissions from this browser.
            const previousEntries = JSON.parse(
                localStorage.getItem(settings.storageKey) || "[]"
            );

            // Add the new entry and a submission date.
            previousEntries.push({
                ...submittedData,
                submittedAt: new Date().toISOString()
            });

            // Save the updated list in this browser only.
            localStorage.setItem(
                settings.storageKey,
                JSON.stringify(previousEntries)
            );

            // Clear the form after saving.
            form.reset();

            // Show the confirmation message on the page.
            const feedback = form.querySelector(".form-feedback");

            if (feedback) {
                feedback.textContent = settings.successMessage;
            }
        });
    });
}


/* ----------------------------------------------------------
   6. HANDLE THE DEMO PORTAL LOGIN
   ---------------------------------------------------------- */

function setupDemoPortalLogin() {
    const loginForm = document.getElementById("login-form");

    // Only the login page contains this form.
    if (!loginForm) {
        return;
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Read the role selected by the visitor.
        const formData = new FormData(loginForm);
        const selectedRole = formData.get("role");

        // Each role opens its matching sample dashboard.
        const dashboardPages = {
            patient: "patient-dashboard.html",
            doctor: "doctor-dashboard.html",
            admin: "admin-dashboard.html"
        };

        // Navigate to the selected dashboard.
        // This is a demonstration only, not secure authentication.
        const destination = dashboardPages[selectedRole];

        if (destination) {
            window.location.href = destination;
        }
    });
}


/* ----------------------------------------------------------
   7. ADD SIMPLE SCROLL REVEAL ANIMATIONS
   ---------------------------------------------------------- */

function setupScrollAnimations() {
    // Select elements that should appear as the visitor scrolls.
    const animatedElements = document.querySelectorAll(
        ".service-card, .info-card, .doctor-card, .dashboard-stat, .about-image"
    );

    // Add the starting animation class to each selected element.
    animatedElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Use a fallback for browsers without IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
        animatedElements.forEach(function (element) {
            element.classList.add("visible");
        });

        return;
    }

    // Watch elements and reveal them when they enter the screen.
    const observer = new IntersectionObserver(
        function (entries, currentObserver) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    // Stop watching an element after it is revealed.
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    animatedElements.forEach(function (element) {
        observer.observe(element);
    });
}
