document.getElementById('mobile-header').innerHTML = `
  <div class="attorna-mobile-header-wrap">
    <div class="attorna-mobile-header attorna-header-background attorna-style-slide" style="background: #1c1d30;">
      <div class="attorna-mobile-header-container attorna-container clearfix" style="display: flex; align-items: center; justify-content: space-between; height: 80px;">
        <!-- Logo -->
        <div class="attorna-logo attorna-item-pdlr">
          <div class="attorna-logo-inner">
            <a href="index.html">
              <img src="./images/logo.png" alt="Yağcı Hukuk Logo" width="50" height="50" style="object-fit: contain;">
            </a>
          </div>
        </div>

        <!-- Sağ Taraf: Arama + Hamburger -->
        <div class="attorna-main-menu-right-wrap clearfix" style="display: flex; align-items: center; gap: 28px; margin-left: auto;">
          <!-- Arama İkonu -->
          <div class="attorna-main-menu-search attorna-top-search" id="mobile-search-toggle" style="cursor: pointer; margin-top: 5px;">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 22px; color: #fff;"></i>
          </div>

          <!-- Hamburger Butonu -->
          <div class="attorna-mobile-menu">
            <div id="mobile-menu-toggle" style="cursor: pointer; display: flex; align-items: center; justify-content: center; width: 50px; height: 50px; background: rgba(255,255,255,0.1); border-radius: 50%; box-shadow: 0 4px 15px rgba(0,0,0,0.2); transition: all 0.3s ease;">
              <i class="fa fa-bars" style="font-size: 24px; color: #fff;"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

// Mobil Menü Paneli - Menü Listesi DÜZELTİLDİ (daha şık, ortalı, boşluklar temizlendi)
document.body.insertAdjacentHTML('beforeend', `
  <div id="attorna-mobile-menu">
    <div class="mm-menu-close" id="mobile-menu-close">
      <i class="fa fa-times"></i>
    </div>
    <ul class="mobile-menu-list">
      <li><a href="hakkinda.html">Hakkımızda</a></li>
      <li><a href="alanlar.html">Uygulama Alanları</a></li>
      <li><a href="ekip.html">Avukatlarımız</a></li>
      <li><a href="iletisim.html">İletişim</a></li>
    </ul>
  </div>
  <div class="mobile-menu-overlay" id="mobile-menu-overlay"></div>
`);

// Menü işlevselliği (değişmedi, çalışıyor)
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const menuClose = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('attorna-mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');

  const openMenu = () => {
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) closeMenu();
  });

  const searchToggle = document.getElementById('mobile-search-toggle');
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      document.getElementById('attorna-search-overlay')?.classList.add('active');
    });
  }
});