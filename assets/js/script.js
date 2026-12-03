$(document).ready(function () {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    $('#menu').on('click', function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // Close menu when clicking a navigation link
    $('.navbar a').on('click', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');
    });


    // =========================
    // SCROLL EVENTS
    // =========================

    function handleScroll() {

        const scrollPosition = $(window).scrollTop();

        // Scroll to top button
        $('#scroll-top').toggleClass('active', scrollPosition > 60);

        // Close mobile navigation
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        // Navigation scroll spy
        $('section[id]').each(function () {

            const sectionTop = $(this).offset().top - 200;
            const sectionBottom = sectionTop + $(this).outerHeight();
            const sectionId = $(this).attr('id');

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                $('.navbar a').removeClass('active');

                $('.navbar a[href="#' + sectionId + '"]')
                    .addClass('active');
            }

        });
    }

    $(window).on('scroll load', handleScroll);


    // =========================
    // SMOOTH SCROLLING
    // =========================

    $('a[href^="#"]').on('click', function (event) {

        const targetId = $(this).attr('href');

        if (!targetId || targetId === '#') return;

        const target = document.querySelector(targetId);

        // Do not intercept links without a valid target
        if (!target) return;

        event.preventDefault();

        $('html, body').animate({
            scrollTop: $(target).offset().top
        }, 500, 'linear');

    });


    // =========================
    // TYPED.JS ANIMATION
    // =========================

    if (
        document.querySelector('.typing-text') &&
        typeof Typed !== 'undefined'
    ) {

        new Typed('.typing-text', {
            strings: [
                'Penetration Testing',
                'Digital Forensics',
                'Cloud Security',
                'Security Auditing',
                'Incident Response'
            ],
            loop: true,
            typeSpeed: 50,
            backSpeed: 25,
            backDelay: 800
        });

    }


    // =========================
    // VANILLA TILT
    // =========================

    if (typeof VanillaTilt !== 'undefined') {

        VanillaTilt.init(
            document.querySelectorAll('.tilt'),
            {
                max: 15,
                speed: 400,
                glare: true,
                'max-glare': 0.2
            }
        );

    }


    // =========================
    // SCROLL REVEAL
    // =========================

    if (typeof ScrollReveal !== 'undefined') {

        const reveal = ScrollReveal({
            origin: 'top',
            distance: '50px',
            duration: 900,
            delay: 100,
            reset: false
        });

        reveal.reveal('.home .content', { delay: 200 });
        reveal.reveal('.home .image', { delay: 300 });

        reveal.reveal('.about .image', { origin: 'left' });
        reveal.reveal('.about .content', { origin: 'right' });

        reveal.reveal('.skills .bar', { interval: 100 });

        reveal.reveal('.education .box', { interval: 150 });

        reveal.reveal('.work .box', { interval: 150 });

        reveal.reveal('.experience .timeline .container', {
            interval: 150
        });

    }


    // =========================
    // DYNAMIC COPYRIGHT YEAR
    // =========================

    const yearElement = document.getElementById('current-year');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});


// =========================
// PAGE VISIBILITY
// =========================

document.addEventListener('visibilitychange', function () {

    if (document.visibilityState === 'visible') {
        document.title = 'Yassir Barkaoui | Cybersecurity Engineer';
    } else {
        document.title = 'Come Back To Portfolio';
    }

});
