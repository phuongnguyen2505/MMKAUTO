export const Services = () => /* html */ `
<section class="services">
    <div class="services__inner">
        <div class="services__header">
            <div class="services__line-group services__line-group--left">
                <div class="line-top"></div>
                <div class="line-bottom"></div>
            </div>
            <div class="services__title-wrapper">
                <h2 class="services__title"><span>DỊCH VỤ NỔI BẬT</span></h2>
            </div>
            <div class="services__line-group services__line-group--right">
                <div class="line-top"></div>
                <div class="line-bottom"></div>
            </div>
        </div>

        <div class="services__tabs">
            <button class="services__tab services__tab--active" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">LIMOUSINE</button>
            <button class="services__tab" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">NỘI THẤT</button>
            <button class="services__tab" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">NGOẠI THẤT</button>
            <button class="services__tab" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">ÂM THANH</button>
            <button class="services__tab" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">MÀN HÌNH ANDROID</button>
            <button class="services__tab" onclick="let p=this.parentElement; [...p.children].forEach(c=>c.classList.remove('services__tab--active')); this.classList.add('services__tab--active')">CÁCH ÂM</button>
        </div>

        <div class="services__grid">
            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-1.jpg" alt="Sàn Carbon Fiber" loading="lazy" />
                    <span class="service-card__badge">SÀN LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">SÀN CARBON FIBER FORET MMK</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-2.jpg" alt="Ghế Limousine Ngã Thành Sofa" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ LIMOUSINE NGÃ THÀNH SOFA</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-3.jpg" alt="Ghế Limousine Hàng 3" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ LIMOUSINE HÀNG 3</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-4.jpg" alt="Ghế Độc Quyền Mika" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ ĐỘC QUYỀN MIKA THẾ HỆ 3.0</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-5.jpg" alt="Ghế Limousine Toyota Alphard" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ LIMOUSINE TOYOTA ALPHARD</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-6.jpg" alt="Ghế Mika 6.0 Kia Carnival Hàng 2" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ MIKA 6.0 KIA CARNIVAL HÀNG 2</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-7.jpg" alt="Ghế Điện Chuyên Dụng Carnival" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ ĐIỆN CHUYÊN DỤNG CARNIVAL</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>

            <div class="service-card">
                <div class="service-card__media">
                    <img src="/images/service-8.jpg" alt="Ghế Mika 6.0 Kia Carnival Hàng 2" loading="lazy" />
                    <span class="service-card__badge">GHẾ LIMOUSINE</span>
                </div>
                <div class="service-card__content">
                    <h3 class="service-card__title">GHẾ MIKA 6.0 KIA CARNIVAL HÀNG 2</h3>
                </div>
                <div class="service-card__footer">
                    <a href="#" class="service-card__link">
                        <span class="icon">›</span> Trải nghiệm thử
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
`;
