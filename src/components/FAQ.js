export const FAQ = () => /* html */ `
<section class="faq">
    <div class="faq__inner">
        <div class="faq__left">
            <img src="/images/faq-1.jpg" alt="MMK Auto" class="faq__image" loading="lazy" />
            <div class="faq__logo-wrapper">
                <img src="/images/faq-2.jpg" alt="MMK Auto" class="faq__logo" loading="lazy" />
            </div>
            <button class="faq__btn">ĐẶT LỊCH TRẢI NGHIỆM</button>
        </div>
        
        <div class="faq__right">
            <div class="faq__header">
                <h2 class="faq__title">Khách hỏi <strong>MMK</strong> hồi đáp</h2>
            </div>
            
            <div class="faq__accordion">
                <div class="faq__item faq__item--active">
                    <button class="faq__question" onclick="const p = this.parentElement; const isActive = p.classList.contains('faq__item--active'); document.querySelectorAll('.faq__item').forEach(item => item.classList.remove('faq__item--active')); if(!isActive) p.classList.add('faq__item--active');">
                        MMK có chi nhánh ở Hà Nội không ?
                        <span class="faq__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </span>
                    </button>
                    <div class="faq__answer">
                        <p>Chế độ bảo hành và hậu bán hàng uy tín chất lượng với thời gian bảo hành 3 năm – 5 năm – 10 năm cho các dịch vụ tuyệt vời.</p>
                    </div>
                </div>

                <div class="faq__item">
                    <button class="faq__question" onclick="const p = this.parentElement; const isActive = p.classList.contains('faq__item--active'); document.querySelectorAll('.faq__item').forEach(item => item.classList.remove('faq__item--active')); if(!isActive) p.classList.add('faq__item--active');">
                        Độ Limousine Carnival có kiểm định được không ?
                        <span class="faq__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </span>
                    </button>
                    <div class="faq__answer">
                        <p>MMK Auto hỗ trợ tư vấn và cung cấp các gói độ đạt chuẩn, đảm bảo tuân thủ các quy định đăng kiểm hiện hành để khách hàng an tâm sử dụng.</p>
                    </div>
                </div>

                <div class="faq__item">
                    <button class="faq__question" onclick="const p = this.parentElement; const isActive = p.classList.contains('faq__item--active'); document.querySelectorAll('.faq__item').forEach(item => item.classList.remove('faq__item--active')); if(!isActive) p.classList.add('faq__item--active');">
                        Có bảo hành độ ghế điện Mika 6.0 không ?
                        <span class="faq__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </span>
                    </button>
                    <div class="faq__answer">
                        <p>Sản phẩm ghế điện Mika 6.0 được bảo hành chính hãng. Chi tiết thời gian và hạng mục bảo hành sẽ được đính kèm trong sổ bảo hành khi bàn giao xe.</p>
                    </div>
                </div>

                <div class="faq__item">
                    <button class="faq__question" onclick="const p = this.parentElement; const isActive = p.classList.contains('faq__item--active'); document.querySelectorAll('.faq__item').forEach(item => item.classList.remove('faq__item--active')); if(!isActive) p.classList.add('faq__item--active');">
                        Có trải nghiệm thực tế không ?
                        <span class="faq__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </span>
                    </button>
                    <div class="faq__answer">
                        <p>Kính mời quý khách đến trực tiếp showroom của MMK Auto để được tận tay trải nghiệm các mẫu ghế và không gian nội thất Limousine cao cấp nhất.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
`;
