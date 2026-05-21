// Слайдер для участников
function Slider (slider, prev, next, current, total, items, dotsContainer = null, autoPlay = false, interval = 4000) {
    const track = document.querySelector(slider);
    const prevBtn = document.querySelector(prev);
    const nextBtn = document.querySelector(next);
    const currentEl = document.querySelector(current);
    const totalEl = document.querySelector(total);
    const card = document.querySelector(items);

    let index = 0;

    function getCardWidth() {
    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap) || 0;
    return card.offsetWidth + gap;
    }

    function getVisibleCards() {
    return window.innerWidth <= 768 ? 1 : 3;
    }

    const totalCards = document.querySelectorAll(items).length;

    if (currentEl && totalEl) {
        totalEl.textContent = totalCards;
    }

    nextBtn.addEventListener('click', () => {
        const visibleCards = getVisibleCards();

        if (index >= totalCards - visibleCards) {
            if (autoPlay) {
                index = 0;
            }
        } else {
            index++;
        }

        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        const visibleCards = getVisibleCards();

        if (index <= 0) {
            if (autoPlay) {
                index = totalCards - visibleCards;
            }
        } else {
            index--;
        }

        updateSlider();
    });

    window.addEventListener('resize', () => {
        index = 0;
        updateSlider();
    });

    const dotsEl = dotsContainer ? document.querySelector(dotsContainer) : null;
    let dots = [];

    if (dotsEl) {
        dotsEl.innerHTML = '';

        for (let i = 0; i < totalCards; i++) {
            const dot = document.createElement('button');
            dot.classList.add('dot');

            dot.addEventListener('click', () => {
            index = i;
            updateSlider();
            });

            dotsEl.appendChild(dot);
            dots.push(dot);
        }
    }

    let autoSlideInterval = null;

    function startAutoPlay() {
        if (!autoPlay) return;

        autoSlideInterval = setInterval(() => {
            const visibleCards = getVisibleCards();

            if (index >= totalCards - visibleCards) {
                index = 0;
            } else {
                index++;
            }

            updateSlider();
        }, interval);
    }

    function stopAutoPlay() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    function updateSlider() {
        const cardWidth = getCardWidth();
        const visibleCards = getVisibleCards();

        track.style.transform = `translateX(-${index * cardWidth}px)`;
        if (currentEl && totalEl) {
            currentEl.textContent = Math.min(index + visibleCards, totalCards);
        }

        if (dots.length) {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        updateButtons();
    }

    function updateButtons() {
        const visibleCards = getVisibleCards();

        const isStart = index === 0;
        const isEnd = index >= totalCards - visibleCards;

        if (!autoPlay) {
            prevBtn.classList.toggle('slider-btn--disabled', isStart);
            nextBtn.classList.toggle('slider-btn--disabled', isEnd);
        }
        
    }
    
    startAutoPlay();
    updateSlider();
}

Slider(".players_slider", ".players_btn--prev", ".players_btn--next", ".players_current", ".players_total", ".player", null, true, 4000);
Slider(".steps_list", ".steps_btn--prev", ".steps_btn--next", null, null, ".steps_slide", ".steps_dots");
