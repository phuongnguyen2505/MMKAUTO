export const Header = () => /* html */ `
  <header class="header">
    <div class="header__inner">
      <a href="/" class="header__logo">
        <img src="/images/logo.png" alt="MMK Auto" />
      </a>
      <div class="header__center">
        <button class="header__category">
          Danh mục
        </button>
        <div class="header__search">
          <input type="text" placeholder="Tìm kiếm..." />
          <button class="header__search-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="header__right">
        <a href="tel:0818005522" class="header__hotline">
          <div class="header__right-icon">
            <img src="/images/call.png" alt="">
          </div>
          <div class="header__hotline-text">
            <span>Gọi mua hàng:</span>
            <strong>08.1800.5522</strong>
          </div>
        </a>

        <nav class="header__nav">
          <a href="#" class="header__nav-item">
            <div class="header__right-icon">
              <img src="/images/franchise.png" alt="">
            </div>
            <span>Nhượng Quyền</span>
          </a>
          <a href="#" class="header__nav-item">
            <div class="header__right-icon">
              <img src="/images/education.png" alt="">
            </div>
            <span>Khoá Học</span>
          </a>
          <a href="#" class="header__nav-item">
            <div class="header__right-icon">
              <img src="/images/car.png" alt="">
            </div>
            </svg>
            <span>Độ Xe Chất</span>
          </a>
        </nav>

        <button class="header__cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </button>

        <!-- Mobile hamburger -->
        <button class="header__hamburger" id="hamburger">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

      </div>
    </div>

    <!-- Mobile menu -->
    <div class="header__mobile-menu" id="mobileMenu">
      <a href="tel:0818005522">📞 08.1800.5522</a>
      <a href="#">Nhượng Quyền</a>
      <a href="#">Khoá Học</a>
      <a href="#">Độ Xe Chất</a>
    </div>
  </header>
`;
