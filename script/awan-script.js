        // Mobile Menu
        document.getElementById('hamburger').addEventListener('click', () => {
            document.getElementById('nav-menu').classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('nav-menu').classList.remove('active');
            });
        });

        // Navbar scroll
        window.addEventListener('scroll', () => {
            document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
        });

        // CAROUSEL
        let currentSlide = 0;
        const totalSlides = 3;
        const container = document.getElementById('carousel-container');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        function showSlide(index) {
            currentSlide = (index + totalSlides) % totalSlides;
            container.style.transform = `translateX(-${currentSlide * 33.333}%)`;
        }

        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        setInterval(() => showSlide(currentSlide + 1), 5000);

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href'))?.scrollIntoView({
                    behavior: 'smooth', block: 'start'
                });
            });
        });

        // Animate on scroll
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        });

        document.querySelectorAll('.product-card, .category-btn').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        // Mobile button text toggle
        function handleShopButtons() {
            const shopLinks = document.querySelectorAll('.shop-link');
            const isMobile = window.innerWidth <= 1023;
            
            shopLinks.forEach(link => {
                const textSpan = link.querySelector('.btn-text');
                if (textSpan) {
                    if (isMobile) {
                        textSpan.style.display = 'none';
                    } else {
                        textSpan.style.display = 'inline';
                    }
                }
            });
        }

        // Initial call and resize listener
        handleShopButtons();
        window.addEventListener('resize', handleShopButtons);