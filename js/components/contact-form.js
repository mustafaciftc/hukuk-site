// Contact Form Component
document.getElementById('contact-form').innerHTML = `
    <section id="iletisim" class="contact-form-section">
        <div class="attorna-container" style="max-width: 845px;">
            <div class="contact-form-wrapper">
                <div class="contact-form-header">
                    <h2 class="contact-form-title">Ücretsiz Danışmanlık</h2>
                    <p class="contact-form-subtitle">
                        Hukuk karmaşık bir konudur. Bunu ihmal ederseniz büyük sorunlara yol açabilir. Size
                        yardımcı olalım!
                    </p>
                </div>

                <form id="contactForm" class="contact-form">
                    <div class="form-row">
                        <input type="text" placeholder="Adınız*" required class="form-input">
                        <input type="tel" placeholder="Telefon*" required class="form-input">
                    </div>
                    <div class="form-row">
                        <select class="form-select">
                            <option>Kurumsal Hukuk</option>
                            <option>Ceza Hukuku</option>
                            <option>Kişisel Yaralanma</option>
                        </select>
                        <input type="email" placeholder="E-posta*" required class="form-input">
                    </div>
                    <textarea placeholder="Mesajınız*" required rows="5" class="form-textarea"></textarea>
                    <button type="submit" class="submit-button">
                        Şimdi Gönder
                    </button>
                </form>
            </div>
        </div>
    </section>
`;

// Contact Form Submission
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Basic validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#ff6b6b';
                    isValid = false;
                } else {
                    field.style.borderColor = '#ddd';
                }
            });
            
            if (isValid) {
                // Simulate form submission
                const submitButton = this.querySelector('.submit-button');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = 'Gönderiliyor...';
                submitButton.disabled = true;
                
                setTimeout(() => {
                    alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
                    contactForm.reset();
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 1500);
            } else {
                alert('Lütfen tüm zorunlu alanları doldurun.');
            }
        });
    }
});