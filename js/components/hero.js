// Hero Slider Component
document.getElementById('hero-section').innerHTML = `
    <div class="hero-slider">
        <div class="hero-slide active" style="background-image:url('./images/bg-column-blue.png')"></div>
        <div class="hero-slide"
            style="background-image:url('./images/photo-1589829545856-d10d557cf95f.jpg')"></div>

        <!-- Overlay -->
        <div class="hero-overlay"></div>

        <!-- Content -->
        <div class="attorna-container hero-content">
            <div class="hero-text">
                <h1 style="color: #fff;">Yağcı Hukuk Bürosu</h1>
                <p>
                    Finans ve iş hukuku alanında lider bir hukuk bürosuyuz.<br>
                    20 yıldan fazla deneyimle yanınızdayız.
                </p>
                <a href="#iletisim" class="hero-btn" style="margin-bottom: 30px;">
                    İletişime Geç <i class="fa fa-arrow-right"></i>
                </a>
            </div>
        </div>
    </div>
`;

// Initialize Hero Slider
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