export const Floating = () => /* html */ `
<div class="floating-widget">
    <div class="floating-contact">
        <a href="#" class="floating-item" target="_blank">
            <div class="floating-item__icon">
                <img src="/images/facebook.png" alt="Fanpage" loading="lazy" />
            </div>
            <div class="floating-item__text">
                <span class="floating-item__title">Fanpage</span>
                <span class="floating-item__subtitle">mmkauto.vn</span>
            </div>
        </a>
        
        <a href="#" class="floating-item" target="_blank">
            <div class="floating-item__icon">
                <img src="/images/messenger.png" alt="Chat Facebook" loading="lazy" />
            </div>
            <div class="floating-item__text">
                <span class="floating-item__title">Chat Facebook</span>
                <span class="floating-item__subtitle">(8h-24h)</span>
            </div>
        </a>
        
        <a href="#" class="floating-item" target="_blank">
            <div class="floating-item__icon">
                <img src="/images/zalo.png" alt="Chat Zalo" loading="lazy" />
            </div>
            <div class="floating-item__text">
                <span class="floating-item__title">Chat Zalo</span>
                <span class="floating-item__subtitle">(8h-24h)</span>
            </div>
        </a>
        
        <a href="tel:0818005522" class="floating-item">
            <div class="floating-item__icon floating-hotline">
                <img src="/images/call-floating.png" alt="Hotline" loading="lazy" />
            </div>
            <div class="floating-item__text">
                <span class="floating-item__title">08 1800 5522</span>
                <span class="floating-item__subtitle">(8h-24h)</span>
            </div>
        </a>
    </div>

    <button class="scroll-top" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
    </button>
</div>
`;
