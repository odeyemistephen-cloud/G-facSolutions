/* 
   G-FAC SOLUTIONS
   MAIN.JS

   Main website functionality:

   - Hero slider
   - Hero dots
   - Header scroll effect
   - Services animations
   - Scroll reveal
   - Smooth scrolling
   - Back to top
   - CTA button interaction
   - Testimonials slider

   IMPORTANT:
   JavaScript does NOT control the position of the
   top bar, header or navbar.

   CSS controls:
       position
       top
       z-index
       layout
       responsive navigation

   JavaScript only controls:
       .scrolled
       .active
       .is-visible
       .show



/* 
   HERO SLIDER
*/

function initializeHeroSlider() {

    const slides =
        document.querySelectorAll(
            ".hero-slide"
        );

    const dots =
        document.querySelectorAll(
            ".hero-dot"
        );


    if (!slides.length) {
        return;
    }


    /* Prevent duplicate initialization */

    const hero =
        slides[0].closest(".hero");

    if (
        hero &&
        hero.dataset.sliderReady === "true"
    ) {
        return;
    }


    if (hero) {
        hero.dataset.sliderReady = "true";
    }


    let currentSlide = 0;

    let slideInterval = null;


    /* 
       SHOW SLIDE
    */

    function showSlide(index) {

        if (!slides.length) {
            return;
        }


        if (index >= slides.length) {
            index = 0;
        }


        if (index < 0) {
            index = slides.length - 1;
        }


        slides.forEach((slide) => {

            slide.classList.remove(
                "active"
            );

        });


        dots.forEach((dot) => {

            dot.classList.remove(
                "active"
            );

        });


        slides[index].classList.add(
            "active"
        );


        if (dots[index]) {

            dots[index].classList.add(
                "active"
            );

        }


        currentSlide = index;

    }


    /* 
       NEXT SLIDE
    */

    function nextSlide() {

        showSlide(
            currentSlide + 1
        );

    }


    /* 
       START SLIDER
    */

    function startSlider() {

        if (slideInterval) {

            clearInterval(
                slideInterval
            );

        }


        if (slides.length <= 1) {

            slideInterval = null;

            return;

        }


        slideInterval =
            setInterval(
                nextSlide,
                6000
            );

    }


    /* 
       DOT CONTROLS
   */

    dots.forEach(
        (dot, index) => {

            dot.addEventListener(
                "click",
                () => {

                    showSlide(index);

                    startSlider();

                }
            );

        }
    );


    /* 
       INITIAL SLIDE
    */

    showSlide(0);

    startSlider();

}


/* 
   HOME TESTIMONIAL SLIDER
*/

function initializeTestimonials() {

    const section =
        document.querySelector(
            ".home-testimonials-section"
        );


    if (!section) {
        return;
    }


    if (
        section.dataset.testimonialsReady ===
        "true"
    ) {
        return;
    }


    section.dataset.testimonialsReady =
        "true";


    const cards =
        section.querySelectorAll(
            ".home-testimonial-card"
        );


    const dots =
        section.querySelectorAll(
            ".home-testimonial-dot"
        );


    const previous =
        section.querySelector(
            '.home-testimonial-arrow[aria-label="Previous testimonial"]'
        );


    const next =
        section.querySelector(
            '.home-testimonial-arrow[aria-label="Next testimonial"]'
        );


    if (cards.length <= 1) {

        return;

    }


    let current = 0;

    let timer = null;


    /* 
       SHOW TESTIMONIAL
    */

    function show(index) {

        current =
            (index + cards.length) %
            cards.length;


        cards.forEach(
            (card, cardIndex) => {

                card.classList.toggle(
                    "is-active",
                    cardIndex === current
                );

            }
        );


        dots.forEach(
            (dot, dotIndex) => {

                const active =
                    dotIndex === current;


                dot.classList.toggle(
                    "is-active",
                    active
                );


                dot.setAttribute(
                    "aria-selected",
                    String(active)
                );

            }
        );

    }


    /* 
       START AUTOPLAY
    */

    function start() {

        if (timer) {

            clearInterval(timer);

        }


        timer =
            setInterval(
                () => {

                    show(
                        current + 1
                    );

                },
                15000
            );

    }


    /* 
       USER INTERACTION
    */

    function interact(index) {

        show(index);

        start();

    }


    /* 
       CONTROLS
    */

    if (previous) {

        previous.addEventListener(
            "click",
            () => {

                interact(
                    current - 1
                );

            }
        );

    }


    if (next) {

        next.addEventListener(
            "click",
            () => {

                interact(
                    current + 1
                );

            }
        );

    }


    dots.forEach(
        (dot, index) => {

            dot.addEventListener(
                "click",
                () => {

                    interact(index);

                }
            );

        }
    );


    /* 
       PAUSE ON HOVER
    */

    section.addEventListener(
        "mouseenter",
        () => {

            if (timer) {

                clearInterval(timer);

                timer = null;

            }

        }
    );


    section.addEventListener(
        "mouseleave",
        start
    );


    /* 
       PAUSE WHEN FOCUSED
    */

    section.addEventListener(
        "focusin",
        () => {

            if (timer) {

                clearInterval(timer);

                timer = null;

            }

        }
    );


    section.addEventListener(
        "focusout",
        (event) => {

            if (
                !section.contains(
                    event.relatedTarget
                )
            ) {

                start();

            }

        }
    );


    show(0);

    start();

}


/* 
   HEADER SCROLL EFFECT
   

   IMPORTANT:

   This function DOES NOT change:

       position
       top
       left
       right
       transform
       display

   It only adds/removes:

       .scrolled

   Your CSS controls the fixed header.
*/

function initializeHeaderScroll() {

    const header =
        document.getElementById(
            "site-header"
        ) ||
        document.querySelector(
            ".header"
        );


    if (!header) {
        return;
    }


    if (
        header.dataset.scrollReady ===
        "true"
    ) {
        return;
    }


    header.dataset.scrollReady =
        "true";


    function updateHeader() {

        const isScrolled =
            window.scrollY > 30;


        header.classList.toggle(
            "scrolled",
            isScrolled
        );

    }


    window.addEventListener(
        "scroll",
        updateHeader,
        {
            passive: true
        }
    );


    updateHeader();

}


/* 
   SERVICES
*/

function initializeServices() {

    const serviceCards =
        document.querySelectorAll(
            ".service-card"
        );


    const servicesIntro =
        document.querySelector(
            ".services-intro"
        );


    const servicesCTA =
        document.querySelector(
            ".services-cta"
        ) ||
        document.querySelector(
            ".cta-section"
        );


    /* 
       SERVICE CARD STAGGER
    */

    serviceCards.forEach(
        (card, index) => {

            card.style.setProperty(
                "--service-delay",
                `${index * 80}ms`
            );

        }
    );


    /* 
       REVEAL ELEMENTS
    */

    const revealElements = [

        ...serviceCards,

        ...(servicesIntro
            ? [servicesIntro]
            : []),

        ...(servicesCTA
            ? [servicesCTA]
            : [])

    ];


    if (!revealElements.length) {
        return;
    }


    /* 
       INTERSECTION OBSERVER
    */

    if (
        "IntersectionObserver" in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                !entry.isIntersecting
                            ) {
                                return;
                            }


                            entry.target.classList.add(
                                "is-visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }
                    );

                },
                {
                    threshold: 0.12,

                    rootMargin:
                        "0px 0px -40px 0px"
                }
            );


        revealElements.forEach(
            (element) => {

                element.classList.add(
                    "reveal"
                );


                revealObserver.observe(
                    element
                );

            }
        );

    } else {

        /* Fallback */

        revealElements.forEach(
            (element) => {

                element.classList.add(
                    "is-visible"
                );

            }
        );

    }


    /* 
       SERVICE CARD HOVER
    */

    serviceCards.forEach(
        (card) => {

            if (
                card.dataset.hoverReady ===
                "true"
            ) {
                return;
            }


            card.dataset.hoverReady =
                "true";


            card.addEventListener(
                "mouseenter",
                () => {

                    card.classList.add(
                        "is-hovered"
                    );

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.classList.remove(
                        "is-hovered"
                    );

                }
            );

        }
    );


    /* 
       CTA BUTTON
    */

    if (servicesCTA) {

        servicesCTA
            .querySelectorAll(".btn")
            .forEach(
                (button) => {

                    if (
                        button.dataset.ctaReady ===
                        "true"
                    ) {
                        return;
                    }


                    button.dataset.ctaReady =
                        "true";


                    button.addEventListener(
                        "click",
                        () => {

                            button.classList.add(
                                "clicked"
                            );


                            window.setTimeout(
                                () => {

                                    button.classList.remove(
                                        "clicked"
                                    );

                                },
                                300
                            );

                        }
                    );

                }
            );

    }

}


/* 
   SMOOTH SCROLL
   

   Handles internal section links.

   The fixed header is accounted for using
   scroll-margin-top in JS as a fallback.

   CSS can also define:

       scroll-margin-top: ...;
*/

function initializeSmoothScroll() {

    const anchorLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    anchorLinks.forEach(
        (link) => {

            if (
                link.dataset.smoothScrollReady ===
                "true"
            ) {
                return;
            }


            link.dataset.smoothScrollReady =
                "true";


            link.addEventListener(
                "click",
                (event) => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    let target = null;


                    try {

                        target =
                            document.querySelector(
                                targetId
                            );

                    } catch (error) {

                        /*
                            Invalid CSS selector in href.
                            Allow normal browser behavior.
                        */

                        return;

                    }


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    /*
                        Close the mobile menu if the
                        shared components API is available.
                    */

                    if (
                        window.GfacComponents &&
                        typeof
                        window.GfacComponents
                            .closeMobileMenu ===
                        "function"
                    ) {

                        window.GfacComponents
                            .closeMobileMenu();

                    }


                    /*
                        Read the actual fixed header height.
                    */

                    const header =
                        document.getElementById(
                            "site-header"
                        ) ||
                        document.querySelector(
                            ".header"
                        );


                    const topbar =
                        document.getElementById(
                            "topbar"
                        );


                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;


                    const topbarHeight =
                        topbar
                            ? topbar.offsetHeight
                            : 0;


                    /*
                        Avoid double-counting if the header
                        itself already starts below the topbar.
                    */

                    const headerTop =
                        header
                            ? header.offsetTop
                            : 0;


                    const offset =
                        Math.max(
                            headerTop +
                            headerHeight,
                            topbarHeight +
                            headerHeight
                        );


                    const targetPosition =
                        target.getBoundingClientRect()
                            .top +
                        window.scrollY -
                        offset -
                        10;


                    window.scrollTo(
                        {
                            top:
                                Math.max(
                                    0,
                                    targetPosition
                                ),

                            behavior:
                                window.matchMedia(
                                    "(prefers-reduced-motion: reduce)"
                                ).matches
                                    ? "auto"
                                    : "smooth"
                        }
                    );

                }
            );

        }
    );

}


/* 
   BACK TO TOP
*/

function initializeBackToTop() {

    const backToTop =
        document.querySelector(
            ".back-to-top"
        );


    if (!backToTop) {
        return;
    }


    if (
        backToTop.dataset.ready ===
        "true"
    ) {
        return;
    }


    backToTop.dataset.ready =
        "true";


    function updateBackToTop() {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 500
        );

    }


    window.addEventListener(
        "scroll",
        updateBackToTop,
        {
            passive: true
        }
    );


    backToTop.addEventListener(
        "click",
        (event) => {

            event.preventDefault();


            window.scrollTo(
                {
                    top: 0,

                    behavior:
                        window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches
                            ? "auto"
                            : "smooth"
                }
            );

        }
    );


    updateBackToTop();

}


/* 
   SERVICE ACCESSIBILITY
   

   Kept as a separate function for compatibility
   with the existing GfacMain API.

   It intentionally does not force tabindex or
   keyboard behavior onto cards that are not interactive.
*/

function initializeServiceAccessibility() {

    const serviceCards =
        document.querySelectorAll(
            ".service-card"
        );


    serviceCards.forEach(
        (card) => {

            const interactive =
                card.querySelector(
                    "a, button"
                );


            /*
                Do not modify non-interactive cards.
            */

            if (interactive) {
                return;
            }

        }
    );

}


/* 
   REDUCED MOTION
*/

function initializeReducedMotion() {

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (
        !prefersReducedMotion.matches
    ) {
        return;
    }


    document
        .querySelectorAll(
            ".service-card, " +
            ".services-intro, " +
            ".services-cta, " +
            ".cta-section"
        )
        .forEach(
            (element) => {

                element.style.setProperty(
                    "--service-delay",
                    "0ms"
                );

            }
        );

}


/* 
   MAIN INITIALIZATION
*/

function initializeMain() {

    /*
        Prevent accidental duplicate initialization.
    */

    if (
        document.documentElement.dataset
            .gfacMainReady === "true"
    ) {
        return;
    }


    document.documentElement.dataset
        .gfacMainReady = "true";


    initializeHeroSlider();

    initializeTestimonials();

    initializeHeaderScroll();

    initializeServices();

    initializeSmoothScroll();

    initializeBackToTop();

    initializeServiceAccessibility();

    initializeReducedMotion();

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
        initializeMain,
        {
            once: true
        }
    );

} else {

    initializeMain();

}


/* 
   GLOBAL GFAC MAIN API
*/

window.GfacMain = {

    initializeHeroSlider,

    initializeTestimonials,

    initializeHeaderScroll,

    initializeServices,

    initializeSmoothScroll,

    initializeBackToTop,

    initializeServiceAccessibility,

    initializeReducedMotion,

    initializeMain

};