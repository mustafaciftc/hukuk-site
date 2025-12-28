// Case Studies Component
document.getElementById('case-studies').innerHTML = `
    <section class="case-studies-section">
        <div class="case-studies-container">
            <div class="section-header">
                <span class="section-subtitle">Çalışmalarımızı görün</span>
                <h2 class="section-title">Vaka Çalışmaları</h2>
                <div class="section-divider"></div>
            </div>

            <div class="case-studies-grid">
                <!-- Case Study 1 -->
                <div class="case-study-item">
                    <div class="case-study-image">
                        <img src="images/Family1-600x600.jpg" alt="Aile Hukuku">
                        <div class="case-study-overlay">
                            <h3 class="case-study-title">Aile İçi Şiddet Davası</h3>
                            <div class="case-study-icon">
                                <i class="fa fa-search-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Case Study 2 -->
                <div class="case-study-item">
                    <div class="case-study-image">
                        <img src="images/Giving-Million-Air-Its-Wings-600x600.jpg" alt="Kurumsal Hukuk">
                        <div class="case-study-overlay">
                            <h3 class="case-study-title">Kurumsal Birleşme</h3>
                            <div class="case-study-icon">
                                <i class="fa fa-search-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Case Study 3 -->
                <div class="case-study-item">
                    <div class="case-study-image">
                        <img src="images/Reinventing-the-Riverfront-600x600.jpg" alt="Trafik Kazası">
                        <div class="case-study-overlay">
                            <h3 class="case-study-title">Trafik Kazası Sigortası</h3>
                            <div class="case-study-icon">
                                <i class="fa fa-search-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Case Study 4 -->
                <div class="case-study-item">
                    <div class="case-study-image">
                        <img src="images/Making-Sure-the-Closing-Happens-600x600.jpg" alt="Gayrimenkul">
                        <div class="case-study-overlay">
                            <h3 class="case-study-title">Gayrimenkul Tapu İşlemleri</h3>
                            <div class="case-study-icon">
                                <i class="fa fa-search-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Case Study 5 -->
                <div class="case-study-item">
                    <div class="case-study-image">
                        <img src="images/Public-Company-Fraud-600x600.jpg" alt="Şirket Dolandırıcılığı">
                        <div class="case-study-overlay">
                            <h3 class="case-study-title">Şirket Dolandırıcılığı Davası</h3>
                            <div class="case-study-icon">
                                <i class="fa fa-search-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

// Case Studies Interaction
document.addEventListener('DOMContentLoaded', () => {
    const caseStudyItems = document.querySelectorAll('.case-study-item');
    
    caseStudyItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.case-study-title').textContent;
            alert(`${title} detaylarına yakında erişebileceksiniz.`);
        });
    });
});