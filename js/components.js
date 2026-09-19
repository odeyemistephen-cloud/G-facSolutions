
const GFAC_COMPONENTS_BASE_URL = new URL(
    ".",
    document.currentScript
        ? document.currentScript.src
        : window.location.href
);


/* 
   LOGO URL
*/

const GFAC_LOGO_URL = new URL(
    "../Assets/logos/logo1.jpeg",
    GFAC_COMPONENTS_BASE_URL
).href;


/* 
   NAVIGATION HELPERS
*/

function getMenuToggle() {

    return (
        document.getElementById("menuToggle") ||
        document.querySelector(".menu-toggle")
    );

}


function getNavMenu() {

    return (
        document.getElementById("navMenu") ||
        document.querySelector(".nav-menu")
    );

}


/*
   ACTIVE NAVIGATION LINK
*/

function setActiveNavLink() {

    let currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    if (!currentPage) {
        currentPage = "home.html";
    }


    const navLinks =
        document.querySelectorAll(".nav-link");


    navLinks.forEach((link) => {

        link.classList.remove("active");


        const href =
            link.getAttribute("href");


        if (!href) {
            return;
        }


        if (
            href === "#" ||
            href.startsWith("#")
        ) {
            return;
        }


        let linkPage = "";


        try {

            const resolvedURL =
                new URL(
                    href,
                    window.location.href
                );


            linkPage =
                resolvedURL.pathname
                    .split("/")
                    .pop()
                    .toLowerCase();

        } catch (error) {

            linkPage =
                href
                    .split("/")
                    .pop()
                    .split("?")[0]
                    .split("#")[0]
                    .toLowerCase();

        }


        if (!linkPage) {
            linkPage = "home.html";
        }


        if (currentPage === linkPage) {

            link.classList.add("active");

        }

    });

}


/* 
   CLOSE MOBILE MENU
*/

function closeMobileMenu() {

    const menuToggle =
        getMenuToggle();


    const navMenu =
        getNavMenu();


    if (!navMenu) {
        return;
    }


    navMenu.classList.remove("active");


    if (menuToggle) {

        menuToggle.classList.remove("active");


        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );


        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }


    document.body.classList.remove(
        "menu-open"
    );


    document
        .querySelectorAll(
            ".nav-item.dropdown.open"
        )
        .forEach((dropdown) => {

            dropdown.classList.remove("open");


            const link =
                dropdown.querySelector(
                    ":scope > .nav-link"
                );


            if (link) {

                link.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

}


/* 
   MOBILE DROPDOWNS
*/

function setupMobileDropdowns() {

    const dropdownItems =
        document.querySelectorAll(
            ".nav-item.dropdown"
        );


    dropdownItems.forEach((dropdown) => {

        const dropdownLink =
            dropdown.querySelector(
                ":scope > .nav-link"
            );


        const dropdownMenu =
            dropdown.querySelector(
                ":scope > .dropdown-menu"
            );


        if (
            !dropdownLink ||
            !dropdownMenu
        ) {
            return;
        }


        if (
            dropdown.dataset.dropdownReady ===
            "true"
        ) {
            return;
        }


        dropdown.dataset.dropdownReady =
            "true";


        dropdownLink.setAttribute(
            "aria-haspopup",
            "true"
        );


        dropdownLink.setAttribute(
            "aria-expanded",
            "false"
        );


        dropdownLink.addEventListener(
            "click",
            (event) => {

                if (window.innerWidth > 900) {
                    return;
                }


                if (
                    !dropdown.classList.contains(
                        "open"
                    )
                ) {

                    event.preventDefault();


                    document
                        .querySelectorAll(
                            ".nav-item.dropdown.open"
                        )
                        .forEach((item) => {

                            if (item === dropdown) {
                                return;
                            }


                            item.classList.remove(
                                "open"
                            );


                            const otherLink =
                                item.querySelector(
                                    ":scope > .nav-link"
                                );


                            if (otherLink) {

                                otherLink.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                            }

                        });


                    dropdown.classList.add(
                        "open"
                    );


                    dropdownLink.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                } else {

                    dropdown.classList.remove(
                        "open"
                    );


                    dropdownLink.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    });

}


/* 
   MOBILE NAVIGATION
*/

function setupMobileNavigation() {

    const menuToggle =
        getMenuToggle();


    const navMenu =
        getNavMenu();


    if (
        !menuToggle ||
        !navMenu
    ) {
        return;
    }


    if (
        menuToggle.dataset.menuReady ===
        "true"
    ) {
        return;
    }


    menuToggle.dataset.menuReady =
        "true";


    if (!navMenu.id) {
        navMenu.id = "navMenu";
    }


    menuToggle.setAttribute(
        "aria-controls",
        navMenu.id
    );


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );


    menuToggle.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            event.stopPropagation();


            const isOpen =
                !navMenu.classList.contains(
                    "active"
                );


            navMenu.classList.toggle(
                "active",
                isOpen
            );


            menuToggle.classList.toggle(
                "active",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
                    ? "true"
                    : "false"
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );


            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        }
    );


    navMenu
        .querySelectorAll("a")
        .forEach((link) => {

            link.addEventListener(
                "click",
                () => {

                    const parentDropdown =
                        link.closest(
                            ".nav-item.dropdown"
                        );


                    const isDropdownParent =
                        parentDropdown &&
                        link ===
                        parentDropdown.querySelector(
                            ":scope > .nav-link"
                        );


                    if (
                        window.innerWidth <= 900 &&
                        isDropdownParent &&
                        !parentDropdown.classList.contains(
                            "open"
                        )
                    ) {

                        return;

                    }


                    closeMobileMenu();

                }
            );

        });


    setupMobileDropdowns();

}


/* 
   OUTSIDE MENU CLOSE
*/

function setupOutsideMenuClose() {

    if (
        document.body.dataset.outsideMenuReady ===
        "true"
    ) {
        return;
    }


    document.body.dataset.outsideMenuReady =
        "true";


    document.addEventListener(
        "click",
        (event) => {

            const navMenu =
                getNavMenu();


            const menuToggle =
                getMenuToggle();


            if (
                !navMenu ||
                !menuToggle
            ) {
                return;
            }


            if (
                !navMenu.classList.contains(
                    "active"
                )
            ) {
                return;
            }


            const clickedInsideMenu =
                navMenu.contains(
                    event.target
                );


            const clickedToggle =
                menuToggle.contains(
                    event.target
                );


            if (
                !clickedInsideMenu &&
                !clickedToggle
            ) {

                closeMobileMenu();

            }

        }
    );

}


/* 
   ESCAPE KEY
*/

function setupEscapeKey() {

    if (
        document.body.dataset.escapeMenuReady ===
        "true"
    ) {
        return;
    }


    document.body.dataset.escapeMenuReady =
        "true";


    document.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        }
    );

}


/* 
   WINDOW RESIZE
*/

function setupResizeHandler() {

    if (
        document.body.dataset.resizeReady ===
        "true"
    ) {
        return;
    }


    document.body.dataset.resizeReady =
        "true";


    let resizeTimer;


    window.addEventListener(
        "resize",
        () => {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(() => {

                    if (
                        window.innerWidth > 900
                    ) {

                        closeMobileMenu();

                    }


                    setupMobileDropdowns();

                }, 150);

        }
    );

}


/* 
   LOAD TOP BAR
*/

function loadTopBar() {

    const topbar =
        document.getElementById(
            "topbar"
        );


    if (
        !topbar ||
        topbar.dataset.loaded === "true"
    ) {
        return;
    }


    topbar.dataset.loaded =
        "true";


    topbar.innerHTML = `

        <div class="top-bar">

            <div class="container top-bar-container">

                <div class="top-bar-contact">

                    <a href="tel:+2347080415668">
                        <i class="ri-phone-line"></i>
                        <span>+234 7080415668</span>
                    </a>

                    <a href="tel:+2347080294750">
                        <i class="ri-phone-line"></i>
                        <span>+234 7080294750</span>
                    </a>

                    <a href="mailto:info@gfacsolutions.com">
                        <i class="ri-mail-line"></i>
                        <span>info@gfacsolutions.com</span>
                    </a>

                </div>


                <div class="top-bar-social">

                    <span class="follow-text">
                        Follow Us
                    </span>

                    <a
                        href="#"
                        aria-label="Facebook"
                    >
                        <i class="ri-facebook-fill"></i>
                    </a>

                    <a
                        href="#"
                        aria-label="Instagram"
                    >
                        <i class="ri-instagram-line"></i>
                    </a>

                    <a
                        href="#"
                        aria-label="LinkedIn"
                    >
                        <i class="ri-linkedin-fill"></i>
                    </a>

                    <a
                        href="#"
                        aria-label="YouTube"
                    >
                        <i class="ri-youtube-fill"></i>
                    </a>

                    <a
                        href="https://wa.me/2347080294750"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                    >
                        <i class="ri-whatsapp-line"></i>
                    </a>

                    <a
                        href="#"
                        aria-label="X"
                    >
                        <i class="ri-twitter-x-line"></i>
                    </a>

                </div>

            </div>

        </div>

    `;

}


/* 
   FOOTER PAGE LINKS
*/

function getFooterPageLinks() {

    const pathname =
        window.location.pathname
            .toLowerCase();


    const isPagesFolder =
        pathname.includes("/pages/");


    if (!isPagesFolder) {

        return {

            home: "Home.html",

            about: "./pages/About.html",

            services: "./pages/services.html",

            projects: "./pages/projects.html",

            gallery: "./pages/gallery.html",

            contact: "./pages/contact.html"

        };

    }


    return {

        home: "../Home.html",

        about: "./About.html",

        services: "./services.html",

        projects: "./projects.html",

        gallery: "./gallery.html",

        contact: "./contact.html"

    };

}


/* 
   LOAD FOOTER
*/

function loadFooter() {

    const footer =
        document.getElementById(
            "site-footer"
        );


    if (!footer) {
        return;
    }


    if (
        footer.dataset.loaded ===
        "true"
    ) {
        return;
    }


    footer.dataset.loaded =
        "true";


    const currentYear =
        new Date().getFullYear();


    const links =
        getFooterPageLinks();


    footer.innerHTML = `

        <div class="footer-main">

            <div class="footer-container">


                <div class="footer-column footer-brand">

                    <a
                        href="${links.home}"
                        class="footer-logo"
                        aria-label="G-FAC Solutions Home"
                    >

                        <img
                            src="${GFAC_LOGO_URL}"
                            alt="G-FAC Solutions Logo"
                            class="footer-logo-image"
                            loading="lazy"
                        >

                        <span class="footer-logo-text">
                            G-FAC SOLUTIONS
                        </span>

                    </a>


                    <p class="footer-description">

                        Professional audio, visual,
                        lighting, broadcast and
                        audiovisual solutions designed
                        to deliver reliable,
                        high-quality experiences for
                        every event, production and
                        installation.

                    </p>


                    <div class="footer-socials">

                        <a
                            href="#"
                            class="footer-social"
                            aria-label="Facebook"
                            title="Facebook"
                        >
                            <i class="ri-facebook-fill"></i>
                        </a>


                        <a
                            href="#"
                            class="footer-social"
                            aria-label="Instagram"
                            title="Instagram"
                        >
                            <i class="ri-instagram-line"></i>
                        </a>


                        <a
                            href="#"
                            class="footer-social"
                            aria-label="YouTube"
                            title="YouTube"
                        >
                            <i class="ri-youtube-fill"></i>
                        </a>


                        <a
                            href="https://wa.me/2347080415668"
                            class="footer-social"
                            aria-label="WhatsApp"
                            title="WhatsApp"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i class="ri-whatsapp-line"></i>
                        </a>

                    </div>

                </div>


                <div class="footer-column">

                    <h3 class="footer-title">
                        Quick Links
                    </h3>


                    <ul class="footer-links">

                        <li>
                            <a href="${links.home}">
                                <i class="ri-arrow-right-s-line"></i>
                                Home
                            </a>
                        </li>

                        <li>
                            <a href="${links.about}">
                                <i class="ri-arrow-right-s-line"></i>
                                About Us
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Services
                            </a>
                        </li>

                        <li>
                            <a href="${links.projects}">
                                <i class="ri-arrow-right-s-line"></i>
                                Projects
                            </a>
                        </li>

                        <li>
                            <a href="${links.gallery}">
                                <i class="ri-arrow-right-s-line"></i>
                                Gallery
                            </a>
                        </li>

                        <li>
                            <a href="${links.contact}">
                                <i class="ri-arrow-right-s-line"></i>
                                Contact
                            </a>
                        </li>

                    </ul>

                </div>


                <div class="footer-column">

                    <h3 class="footer-title">
                        Our Services
                    </h3>


                    <ul class="footer-links">

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Audiovisual Production
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Dolby Atmos &amp;
                                Surround Sound
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                ADR &amp;
                                Audio Post-Production
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Equipment Rental
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Studio &amp;
                                Facility Rental
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Training &amp;
                                Capacity Development
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                Live Audio Recording
                            </a>
                        </li>

                        <li>
                            <a href="${links.services}">
                                <i class="ri-arrow-right-s-line"></i>
                                AV Consultancy
                            </a>
                        </li>

                    </ul>

                </div>


                <div class="footer-column footer-contact">

                    <h3 class="footer-title">
                        Contact Us
                    </h3>


                    <div class="footer-contact-item">

                        <i class="ri-map-pin-line"></i>

                        <div>

                            <span>
                                Location
                            </span>

                            <p>
                                Lagos, Nigeria
                            </p>

                        </div>

                    </div>


                    <div class="footer-contact-item">

                        <i class="ri-phone-line"></i>

                        <div>

                            <span>
                                Phone
                            </span>

                            <p>

                                <a href="tel:+2347080415668">
                                    +234 7080415668
                                </a>

                                <br>

                                <a href="tel:+2347080294750">
                                    +234 7080294750
                                </a>

                            </p>

                        </div>

                    </div>


                    <div class="footer-contact-item">

                        <i class="ri-mail-line"></i>

                        <div>

                            <span>
                                Email
                            </span>

                            <p>

                                <a href="mailto:info.hugeperez@gmail.com">
                                    info.hugeperez@gmail.com
                                </a>

                            </p>

                        </div>

                    </div>


                    <div class="footer-contact-item">

                        <i class="ri-time-line"></i>

                        <div>

                            <span>
                                Working Hours
                            </span>

                            <p>
                                Mon – Sat:
                                8:00 AM – 6:00 PM
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>


        <div class="footer-bottom">

            <div class="footer-bottom-container">

                <p>

                    © ${currentYear}

                    <strong>
                        G-FAC Solutions
                    </strong>.

                    All Rights Reserved.

                </p>


                <div class="footer-bottom-links">

                    <a href="#">
                        Privacy Policy
                    </a>

                    <span>|</span>

                    <a href="#">
                        Terms &amp; Conditions
                    </a>

                </div>

            </div>

        </div>

    `;

}


/* 
   WHATSAPP FLOATING BUTTON
*/

function loadWhatsAppOverlay() {

    /*
        Prevent duplicate WhatsApp buttons.
    */

    if (
        document.getElementById(
            "whatsappOverlay"
        )
    ) {
        return;
    }


    const whatsappOverlay =
        document.createElement(
            "div"
        );


    whatsappOverlay.id =
        "whatsappOverlay";


    whatsappOverlay.className =
        "whatsapp-overlay";


    /*
        IMPORTANT:

        The label is outside the circular
        button so CSS can position it
        independently and professionally.
    */

    whatsappOverlay.innerHTML = `

        <span
            class="whatsapp-label"
        >
            Chat with us
        </span>


        <a
            href="https://wa.me/2347080294750"
            class="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with G-FAC Solutions on WhatsApp"
        >

            <span
                class="whatsapp-icon"
                aria-hidden="true"
            >

                <i class="ri-whatsapp-line"></i>

            </span>

        </a>

    `;


    document.body.appendChild(
        whatsappOverlay
    );

}


/* 
   GALLERY / PROJECT FILTERS
*/

function initializeGalleryFilters() {

    const filterGroups =
        document.querySelectorAll(
            ".gallery-filters, .project-filters"
        );


    filterGroups.forEach(
        (group) => {

            if (
                group.dataset.filtersReady ===
                "true"
            ) {
                return;
            }


            group.dataset.filtersReady =
                "true";


            const buttons =
                group.querySelectorAll(
                    ".filter-btn"
                );


            const container =
                group.closest("section") ||
                document;


            const items =
                container.querySelectorAll(
                    ".gallery-card[data-category], " +
                    ".project-card[data-category]"
                );


            const emptyState =
                container.querySelector(
                    ".gallery-empty-state, " +
                    ".projects-empty-state"
                );


            buttons.forEach(
                (button) => {

                    button.addEventListener(
                        "click",
                        () => {

                            const filter =
                                button.dataset.filter ||
                                "all";


                            buttons.forEach(
                                (btn) => {

                                    const active =
                                        btn === button;


                                    btn.classList.toggle(
                                        "active",
                                        active
                                    );


                                    btn.setAttribute(
                                        "aria-pressed",
                                        String(active)
                                    );

                                }
                            );


                            let visible = 0;


                            items.forEach(
                                (item) => {

                                    const show =
                                        filter === "all" ||
                                        item.dataset.category ===
                                        filter;


                                    item.classList.toggle(
                                        "is-hidden",
                                        !show
                                    );


                                    if (show) {
                                        visible += 1;
                                    }

                                }
                            );


                            if (emptyState) {

                                emptyState.hidden =
                                    visible !== 0;

                            }

                        }
                    );

                }
            );

        }
    );

}


/* 
   GALLERY LIGHTBOX
*/

function initializeGalleryLightbox() {

    const lightbox =
        document.getElementById(
            "galleryLightbox"
        );


    if (!lightbox) {
        return;
    }


    if (
        lightbox.dataset.lightboxReady ===
        "true"
    ) {
        return;
    }


    lightbox.dataset.lightboxReady =
        "true";


    const image =
        document.getElementById(
            "lightboxImage"
        );


    const caption =
        document.getElementById(
            "lightboxCaption"
        );


    const close =
        document.getElementById(
            "lightboxClose"
        );


    const galleryButtons =
        document.querySelectorAll(
            '[data-lightbox="gallery"]'
        );


    function closeLightbox() {

        lightbox.classList.remove(
            "is-open"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "lightbox-open"
        );


        if (image) {

            image.src = "";

            image.alt = "";

        }

    }


    galleryButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                () => {

                    if (!image) {
                        return;
                    }


                    image.src =
                        button.dataset.image ||
                        "";


                    image.alt =
                        button.getAttribute(
                            "aria-label"
                        ) ||
                        button.dataset.title ||
                        "Gallery image";


                    if (caption) {

                        caption.textContent =
                            button.dataset.title ||
                            "";

                    }


                    lightbox.classList.add(
                        "is-open"
                    );


                    lightbox.setAttribute(
                        "aria-hidden",
                        "false"
                    );


                    document.body.classList.add(
                        "lightbox-open"
                    );

                }
            );

        }
    );


    if (close) {

        close.addEventListener(
            "click",
            closeLightbox
        );

    }


    lightbox.addEventListener(
        "click",
        (event) => {

            if (
                event.target === lightbox
            ) {

                closeLightbox();

            }

        }
    );


    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains(
                    "is-open"
                )
            ) {

                closeLightbox();

            }

        }
    );

}


/* 
   INITIALIZE COMPONENTS
*/

function initializeComponents() {

    /*
        Prevent duplicate initialization.
    */

    if (
        document.documentElement.dataset
            .gfacComponentsReady === "true"
    ) {
        return;
    }


    document.documentElement.dataset
        .gfacComponentsReady = "true";


    setupMobileNavigation();

    setupOutsideMenuClose();

    setupEscapeKey();

    setupResizeHandler();

    loadTopBar();

    loadWhatsAppOverlay();

    setActiveNavLink();

    loadFooter();

    initializeGalleryFilters();

    initializeGalleryLightbox();

}


/* 
   DOM READY
*/

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeComponents,
        {
            once: true
        }
    );

} else {

    initializeComponents();

}


/* 
   GLOBAL GFAC COMPONENT API
*/

window.GfacComponents = {

    setActiveNavLink,

    closeMobileMenu,

    setupMobileNavigation,

    setupMobileDropdowns,

    setupOutsideMenuClose,

    setupEscapeKey,

    setupResizeHandler,

    loadTopBar,

    loadWhatsAppOverlay,

    loadFooter,

    initializeGalleryFilters,

    initializeGalleryLightbox,

    initializeComponents

};
