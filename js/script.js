document.addEventListener('DOMContentLoaded', function () {

    // Theme toggle
    const body = document.body;
    const themeButton = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme === 'light') {
        body.classList.add('light');
    }

    updateThemeButton();

    if (themeButton) {
        themeButton.addEventListener('click', function () {
            body.classList.toggle('light');

            localStorage.setItem(
                'portfolio-theme',
                body.classList.contains('light') ? 'light' : 'dark'
            );

            updateThemeButton();
        });
    }

    function updateThemeButton() {
        if (!themeButton) return;

        themeButton.innerHTML = body.classList.contains('light')
            ? '<i class="bi bi-moon-stars"></i>'
            : '<i class="bi bi-sun"></i>';
    }


    // Active navigation link
    const currentPage =
        window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-link').forEach(function (link) {
        const page = (link.getAttribute('href') || '').split('#')[0];

        if (page === currentPage) {
            link.classList.add('active');
        }
    });


    // Typing text
    const typingText = document.getElementById('typingText');

    const words = [
        'IT Student',
        'Frontend Learner',
        'Programming Student',
        'MySQL Learner'
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function type() {
        if (!typingText) return;

        const word = words[wordIndex];

        typingText.textContent = word.substring(0, letterIndex);

        if (!deleting) {
            letterIndex += 1;

            if (letterIndex > word.length) {
                deleting = true;

                setTimeout(type, 900);
                return;
            }
        } else {
            letterIndex -= 1;

            if (letterIndex < 0) {
                letterIndex = 0;
                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        setTimeout(type, deleting ? 55 : 90);
    }

    type();


    // Scroll reveal
    const revealItems = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        revealItems.forEach(function (item) {
            if (item.getBoundingClientRect().top < window.innerHeight - 60) {
                item.classList.add('show');
            }
        });
    }

    revealOnScroll();

    window.addEventListener('scroll', revealOnScroll);


    // Scroll to top
    const scrollTopButton = document.getElementById('scrollTop');

    function updateScrollButton() {
        if (scrollTopButton) {
            scrollTopButton.classList.toggle(
                'show',
                window.scrollY > 400
            );
        }
    }

    updateScrollButton();

    window.addEventListener('scroll', updateScrollButton);

    if (scrollTopButton) {
        scrollTopButton.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // Project filter
    const filterButtons =
        document.querySelectorAll('#projectFilters .filter-btn');

    const projectItems =
        document.querySelectorAll('.project-item');

    filterButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove('active');
            });

            button.classList.add('active');

            const filter = button.dataset.filter;

            projectItems.forEach(function (item) {

                const categories = item.dataset.category || '';

                item.style.display =
                    filter === 'all' || categories.includes(filter)
                        ? ''
                        : 'none';
            });
        });
    });


    // Contact form
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {

        contactForm.addEventListener('submit', function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.classList.add('was-validated');
                return;
            }

            const status =
                document.getElementById('formStatus');

            if (status) {
                status.textContent =
                    'Your message looks good. This frontend demo does not send data to a server.';
            }

            contactForm.reset();

            contactForm.classList.remove('was-validated');
        });
    }

});