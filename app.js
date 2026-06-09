document.addEventListener('DOMContentLoaded', () => {

    // 1. VLASTNÍ KURZOR
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Plynulé následování s lehkým zpožděním
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 60);
    });

    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '60px';
            cursorFollower.style.height = '60px';
            cursorFollower.style.background = 'rgba(212, 175, 55, 0.2)'; // Zlatý glow
        });
        btn.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '36px';
            cursorFollower.style.height = '36px';
            cursorFollower.style.background = 'transparent';
        });
    });

    // 2. EXTRÉMNĚ PLYNULÝ PARALLAX (Použití requestAnimationFrame)
    const parallaxImages = document.querySelectorAll('.parallax-img');
    const heroBg = document.querySelector('.hero-bg');
    let scrollY = window.scrollY;
    let ticking = false;

    function updateParallax() {
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
        }

        parallaxImages.forEach(img => {
            const rect = img.parentElement.getBoundingClientRect();
            // Počítáme parallax jen pro prvky, které jsou aktuálně na obrazovce (úspora výkonu)
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.12;
                img.style.transform = `translateY(${(rect.top * speed) - 40}px)`;
            }
        });
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        // Zabraňuje zasekávání tím, že omezí počet překreslení na obnovovací frekvenci monitoru
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });

    // 3. ANIMACE ODHALENÍ PŘI SCROLLOVÁNÍ (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up');
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));

    // 4. ANIMACE POČÍTADEL (29-0)
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-target'));
                let startValue = 0;

                // Khabibovo skóre 0 udržíme okamžitě na 0
                if (endValue === 0) {
                    target.innerText = "0";
                    observer.unobserve(target);
                    return;
                }

                const duration = 1500;
                const increment = endValue / (duration / 16);

                const updateCounter = () => {
                    startValue += increment;
                    if (startValue < endValue) {
                        target.innerText = Math.ceil(startValue);
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.innerText = endValue;
                    }
                };
                updateCounter();
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.8 });

    counters.forEach(counter => counterObserver.observe(counter));

    // 5. AUDIO INTERAKCE (Send me location)
    const audioBtn = document.getElementById('smash-btn');
    const smeshAudio = document.getElementById('smesh-audio');
    let isPlaying = false;

    audioBtn.addEventListener('click', () => {
        if (!isPlaying) {
            smeshAudio.volume = 0.8;
            smeshAudio.play();
            audioBtn.innerHTML = '<span class="pulse-icon"></span> LISTENING...';
            isPlaying = true;
        } else {
            smeshAudio.pause();
            smeshAudio.currentTime = 0;
            audioBtn.innerHTML = '<span class="pulse-icon"></span> SEND ME LOCATION';
            isPlaying = false;
        }
    });

    smeshAudio.addEventListener('ended', () => {
        audioBtn.innerHTML = '<span class="pulse-icon"></span> SEND ME LOCATION';
        isPlaying = false;
    });

});