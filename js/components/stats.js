// Stats Section Component
document.getElementById('stats-section').innerHTML = `
    <section class="stats-section">
        <div class="stats-overlay"></div>
        <div class="stats-border"></div>

        <div class="stats-container">
            <div class="stats-header">
                <div class="video-play-button">
                    <i class="fa fa-play-circle" id="playButton"></i>
                </div>
                <h2 class="stats-main-title">Müşterilerimizin Yorumları</h2>
                <p class="stats-description">
                    Dağların ötesinde, Vokalia ve Consonantia ülkelerinin ötesinde, kör metinler orada
                    yaşıyor. Semantics kıyısında sağda, büyük bir dil okyanusu.
                </p>
            </div>

            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-number">1000+</div>
                    <div class="stat-label">Müşteri Danışması</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">95%</div>
                    <div class="stat-label">Başarılı Davalar</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">10mln</div>
                    <div class="stat-label">Müşteriler için kurtarılan maliyet</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">30+</div>
                    <div class="stat-label">Profesyonel Avukat</div>
                </div>
            </div>
        </div>

        <!-- Video Modal -->
        <div id="videoModal" class="video-modal" style="margin-top: 20px;">
            <div class="video-modal-content">
                <button id="closeButton" class="close-video-button">×</button>
                <div class="video-wrapper">
                    <iframe id="videoFrame" src="" frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        </div>
    </section>
`;

// Video Modal Functionality
document.addEventListener('DOMContentLoaded', () => {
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
});