// Contact & Articles Component
document.getElementById('contact-articles').innerHTML = `
    <section class="contact-articles-section">
        <div class="attorna-container">
            <div class="contact-articles-grid">
                <!-- Contact Info Box -->
                <div class="contact-info-box">
                    <h3 class="box-title">İletişim Bilgileri</h3>
                    <div class="box-divider"></div>
                    <div class="contact-phone">Hemen Ara: (1)2345-2355-23</div>
                    <ul class="contact-list">
                        <li>
                            <i class="fa fa-envelope-o contact-icon"></i>
                            <span class="contact-text">info@yagcihukuk.com</span>
                        </li>
                        <li>
                            <i class="fa fa-clock-o contact-icon"></i>
                            <span class="contact-text">Pazartesi - Cuma 09:00-17:00</span>
                        </li>
                        <li>
                            <i class="fa fa-map-marker contact-icon"></i>
                            <span class="contact-text">12. Wall Street NY CV564 Amerika Birleşik
                                Devletleri</span>
                        </li>
                    </ul>
                    <p class="contact-description">
                        Dağların ötesinde, Vokalia ve Consonantia ülkelerinin ötesinde, kör metinler orada
                        yaşıyor.
                    </p>
                    <form class="newsletter-form">
                        <input type="email" placeholder="E-posta Adresiniz" class="newsletter-input"
                            required>
                        <button type="submit" class="newsletter-button">Abone Ol</button>
                    </form>
                </div>

                <!-- Recent Articles Box -->
                <div class="recent-articles-box">
                    <h3 class="recent-articles-title">Son Makaleler</h3>
                    <div class="recent-articles-divider"></div>

                    <!-- Article 1 -->
                    <div class="article-item">
                        <div class="article-image">
                            <img src="images/drew-beamer-679505-unsplash-150x150.jpg" alt="Aile Hukuku">
                        </div>
                        <div class="article-content">
                            <h4 class="article-title">
                                <a href="#">Kaliforniya'da Aile İçi Şiddet - Bir Avukat Nasıl Yardımcı
                                    Olabilir?</a>
                            </h4>
                            <div class="article-meta">
                                <span class="article-meta-item">
                                    <i class="fa fa-calendar"></i> 28 Şubat 2019
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-user"></i> John Smith
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-tag"></i> Rekabet Hukuku, Aile, Göçmenlik
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Article 2 -->
                    <div class="article-item">
                        <div class="article-image">
                            <img src="images/rawpixel-804738-unsplash-150x150.jpg" alt="Deniz Hukuku">
                        </div>
                        <div class="article-content">
                            <h4 class="article-title">
                                <a href="#">Bir Kruvaziyer Gemisine Karşı Sözleşme Sınırlamaları İddiasında
                                    Bulunmak</a>
                            </h4>
                            <div class="article-meta">
                                <span class="article-meta-item">
                                    <i class="fa fa-calendar"></i> 28 Şubat 2019
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-user"></i> John Smith
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-tag"></i> Aile, Kar Amacı Gütmeyen
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Article 3 -->
                    <div class="article-item">
                        <div class="article-image">
                            <img src="images/rawpixel-1135753-unsplash-150x150.jpg" alt="Çocuk Hukuku">
                        </div>
                        <div class="article-content">
                            <h4 class="article-title">
                                <a href="#">Gündüz Bakımının Çocukları Koruma Sorumluluğu</a>
                            </h4>
                            <div class="article-meta">
                                <span class="article-meta-item">
                                    <i class="fa fa-calendar"></i> 28 Şubat 2019
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-user"></i> John Smith
                                </span>
                                <span class="article-meta-item">
                                    <i class="fa fa-tag"></i> İflas, Aile
                                </span>
                            </div>
                        </div>
                    </div>

                    <a href="#" class="view-more-link">
                        Daha Fazla Haber Oku <i class="fa fa-long-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>
`;

// Newsletter Form Submission
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('.newsletter-input');
            
            if (emailInput.value && emailInput.value.includes('@')) {
                alert('Aboneliğiniz başarıyla kaydedildi! Teşekkür ederiz.');
                emailInput.value = '';
            } else {
                alert('Lütfen geçerli bir e-posta adresi girin.');
                emailInput.focus();
            }
        });
    }
});