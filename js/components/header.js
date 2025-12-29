// Header Component
document.getElementById('main-header').innerHTML = `
    <header class="attorna-header-wrap attorna-header-style-bar attorna-style-2 attorna-style-left">
        <div class="attorna-header-background"></div>
        <div class="attorna-header-container clearfix attorna-container">
            <div class="attorna-header-container-inner">
                <div class="attorna-logo attorna-item-pdlr">
                    <div class="attorna-logo-inner" style="position: relative; bottom: 10px;">
                        <a href="/">
                            <img src="./images/logo.png" alt="Yağcı Hukuk" width="80" height="80">
                        </a>
                    </div>
                </div>

                <div class="attorna-logo-right-text attorna-item-pdlr clearfix">
                    <div class="attorna-logo-right-box-wrap">
                        <i class="fa fa-bullseye"></i>
                        <div class="attorna-logo-right-box-content-wrap">
                            <div class="attorna-logo-right-box-title">#1</div>
                            <div class="attorna-logo-right-box-caption">Manisa'da Hukuk Bürosu</div>
                        </div>
                    </div>
                    <div class="attorna-logo-right-box-wrap">
                        <i class="fa fa-star"></i>
                        <div class="attorna-logo-right-box-content-wrap">
                            <div class="attorna-logo-right-box-title">30+'dan Fazla</div>
                            <div class="attorna-logo-right-box-caption">Hukuk Ödülü Kazandık</div>
                        </div>
                    </div>
                    <div class="attorna-logo-right-box-wrap">
                        <i class="fa fa-globe"></i>
                        <div class="attorna-logo-right-box-content-wrap">
                            <div class="attorna-logo-right-box-title">10,000+'a</div>
                            <div class="attorna-logo-right-box-caption">Müşteriye Güvendik</div>
                        </div>
                    </div>
                    <a class="attorna-logo-right-button" href="#iletisim">
                        <i class="fa fa-comment-o"></i>Ücretsiz Danışmanlık
                    </a>
                </div>
            </div>
        </div>

        <!-- Navigation -->
        <div class="attorna-navigation-bar-wrap attorna-sticky-navigation">
            <div class="attorna-navigation-container clearfix attorna-container">
                <div class="attorna-navigation-background attorna-item-mglr"></div>
                <div class="attorna-navigation attorna-item-pdlr clearfix">
                    <div class="attorna-main-menu" id="attorna-main-menu">
                        <ul class="sf-menu">
                            <li class="menu-item">
                                <a href="/">Ana Sayfa</a>
                            </li>
                            <li class="menu-item">
                                <a href="hakkinda.html">Hakkımızda</a>
                            </li>
                            <li class="menu-item">
                                <a href="alanlar.html">Uygulama Alanları</a>
                            </li>
                            <li class="menu-item">
                                <a href="ekip.html">Avukatlarımız</a>
                            </li>
                            <li class="menu-item">
                                <a href="iletisim.html">İletişim</a>
                            </li>
                        </ul>
                    </div>
                    <div class="attorna-main-menu-right-wrap clearfix">
                        <div class="attorna-main-menu-search attorna-top-search">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
`;