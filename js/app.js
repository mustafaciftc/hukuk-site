// Main Application Script
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.attorna-mm-menu-button.active');
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                }
                
                // Scroll to target
                const headerHeight = document.querySelector('.attorna-navigation-bar-wrap')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky navigation
    window.addEventListener('scroll', function () {
        const navWrap = document.querySelector('.attorna-navigation-bar-wrap');
        if (navWrap) {
            if (window.scrollY > 100) {
                navWrap.classList.add('is-sticky');
            } else {
                navWrap.classList.remove('is-sticky');
            }
        }
    });

    // Initialize Superfish menu
    if (typeof jQuery !== 'undefined' && jQuery.fn.superfish) {
        jQuery('.sf-menu').superfish({
            animation: { opacity: 'show', height: 'show' },
            speed: 'fast',
            delay: 0,
            autoArrows: true,
            dropShadows: false
        });
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.attorna-mobile-menu-button');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            // Add mobile menu functionality here
        });
    }

    // Form validation for all forms (except those with specific handlers)
    document.querySelectorAll('form:not(#contactForm):not(.newsletter-form)').forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton?.textContent;
            
            if (submitButton) {
                submitButton.textContent = 'Gönderiliyor...';
                submitButton.disabled = true;
            }
            
            setTimeout(() => {
                alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
                this.reset();
                
                if (submitButton) {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }
            }, 1500);
        });
    });

    // Hero slider
    document.addEventListener('DOMContentLoaded', () => {
        const slides = document.querySelectorAll('.hero-slide');
        if (slides.length > 0) {
            let index = 0;
            
            const rotateSlides = () => {
                slides[index].classList.remove('active');
                index = (index + 1) % slides.length;
                slides[index].classList.add('active');
            };
            
            // Start slider if there are multiple slides
            if (slides.length > 1) {
                setInterval(rotateSlides, 5000);
            }
        }
    });

    // Search functionality
    const searchBtns = document.querySelectorAll('.attorna-top-search');
    const searchOverlay = document.getElementById('attorna-search-overlay');
    const searchClose = document.getElementById('search-close');

    searchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchOverlay.querySelector('input').focus();
        });
    });

    searchClose.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    // Video modal functionality
    const playButton = document.getElementById('playButton');
    const videoModal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    const closeButton = document.getElementById('closeButton');

    if (playButton && videoModal && videoFrame && closeButton) {
        playButton.addEventListener('click', function () {
            videoFrame.src = 'https://www.youtube.com/embed/j5zzEaCs57I?autoplay=1';
            videoModal.style.display = 'flex';
        });

        closeButton.addEventListener('click', function () {
            videoModal.style.display = 'none';
            videoFrame.src = '';
        });

        videoModal.addEventListener('click', function (e) {
            if (e.target === videoModal) {
                videoModal.style.display = 'none';
                videoFrame.src = '';
            }
        });

        // Hover effect for play button
        playButton.addEventListener('mouseover', function() {
            this.style.opacity = '1';
        });
        
        playButton.addEventListener('mouseout', function() {
            this.style.opacity = '0.8';
        });
    }

    // Case Studies Interaction
    const caseStudyItems = document.querySelectorAll('.case-study-item');
    
    caseStudyItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.case-study-title').textContent;
            alert(`${title} detaylarına yakında erişebileceksiniz.`);
        });
    });

    // Add loading class to body
    document.body.classList.add('loaded');
});

// Window load event for final initialization
window.addEventListener('load', () => {
    // Remove loading state
    document.body.classList.remove('loading');
    document.body.classList.add('loaded');
    
    // Trigger any animations
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    animatedElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
});

// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.querySelector('.attorna-mobile-menu-button');
    const mobileMenu = document.querySelector('#attorna-mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Toggle body scroll
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.sf-menu a, .attorna-logo a').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenuButton && mobileMenuButton.classList.contains('active')) {
                mobileMenuButton.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
});

