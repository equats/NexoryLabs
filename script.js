// Preloader Logic
const preloader = document.getElementById('preloader');
const preloaderFill = document.getElementById('preloader-fill');
const preloaderPercent = document.getElementById('preloader-percent');

let loadProgress = 0;
const interval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 15) + 5;
    if(loadProgress >= 100) {
        loadProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
            if(preloader) preloader.classList.add('hide');
        }, 500);
    }
    if(preloaderFill) preloaderFill.style.width = `${loadProgress}%`;
    if(preloaderPercent) preloaderPercent.innerText = `${loadProgress}%`;
}, 40);

// Initialize Lenis (Ultra Smooth Scroll)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Custom Cursor
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

if(cursorDot && cursorOutline && window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    // Hover effect on links
    const hoverElements = document.querySelectorAll('a, button, .faq-item, .oa-hamburger');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
}

// Mouse tracking glow effect for Premium Cards
document.querySelectorAll('.premium-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Hamburger menu toggle
const menuBtn = document.getElementById('menu-btn');
const fullMenu = document.getElementById('fullscreen-menu');

menuBtn.addEventListener('click', () => {
    fullMenu.classList.toggle('active');
    
    // Animate hamburger to X
    const spans = menuBtn.querySelectorAll('span');
    if(fullMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu on link click
document.querySelectorAll('.menu-content a').forEach(link => {
    link.addEventListener('click', () => {
        fullMenu.classList.remove('active');
        const spans = menuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all
        faqItems.forEach(faq => {
            faq.classList.remove('active');
            const answer = faq.querySelector('.faq-a');
            answer.style.maxHeight = null;
        });
        
        // Open clicked
        if (!isActive) {
            item.classList.add('active');
            const answer = item.querySelector('.faq-a');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.oa-header');
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Counter Animation
const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 100;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Reveal Animations
let countersStarted = false;
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            if (entry.target.classList.contains('stat-item') && !countersStarted) {
                countersStarted = true;
                animateCounters();
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .load-anim').forEach((el) => {
    observer.observe(el);
});

// Cookie Consent Logic
const cookieConsent = document.getElementById('cookie-consent');
const acceptCookies = document.getElementById('accept-cookies');
const rejectCookies = document.getElementById('reject-cookies');

// Removed localStorage check temporarily so the user can see it again upon refresh
if (cookieConsent) {
    setTimeout(() => {
        cookieConsent.classList.add('show');
    }, 1000);
}

if (acceptCookies) {
    acceptCookies.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieConsent.classList.remove('show');
    });
}

if (rejectCookies) {
    rejectCookies.addEventListener('click', () => {
        cookieConsent.classList.remove('show');
    });
}

// Scroll Progress & Back to Top Logic
const scrollProgress = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // Scroll Progress
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    if(scrollProgress) {
        scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Back to Top visibility
    if(backToTop) {
        if (scrollTop > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

if(backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect for custom cursor on back to top button
    if(cursorOutline && window.innerWidth > 768) {
        backToTop.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        backToTop.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    }
}

// Magnetic Buttons
const magnetics = document.querySelectorAll('.magnetic');
if(window.innerWidth > 768) {
    magnetics.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
            btn.style.transition = 'none';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            btn.style.transform = 'translate(0px, 0px)';
        });
    });
}



// Portfolio Filter Logic
const filterBtns = document.querySelectorAll('.p-filter');
const portfolioCards = document.querySelectorAll('.portfolio-card');

if (filterBtns.length > 0 && portfolioCards.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 400);
                }
            });
        });
    });
}

// Legal Modals Logic
const legalModal = document.getElementById('legal-modal');
const closeLegalBtn = document.getElementById('legal-close');
const openLegalBtns = document.querySelectorAll('.open-legal');
const legalTitle = document.getElementById('legal-title');
const legalContent = document.getElementById('legal-content');

const legalData = {
    privacy: {
        title: "Gizlilik Politikası",
        content: `
            <h3>1. Veri Toplama</h3>
            <p>Nexory Labs olarak, sitemizi ziyaretiniz sırasında iletişim formları vasıtasıyla ad, e-posta gibi temel iletişim bilgilerinizi hizmet kalitemizi artırmak amacıyla toplamaktayız.</p>
            <h3>2. Çerezler (Cookies)</h3>
            <p>Size premium bir dijital deneyim sunmak için sitemizde performans çerezleri kullanılmaktadır. Çerez ayarlarınızı dilediğiniz zaman tarayıcınızdan yönetebilirsiniz.</p>
            <h3>3. Veri Güvenliği</h3>
            <p>Kişisel verileriniz 3. şahıslarla veya kurumlarla kesinlikle paylaşılmaz. Tüm verileriniz en güncel ve güvenli şifreleme protokolleri ile kendi sunucularımızda korunmaktadır.</p>
            <h3>4. İletişim</h3>
            <p>Gizlilik politikamız ile ilgili tüm sorularınız için <strong>info@nexorylabs.com</strong> adresi üzerinden bizimle iletişime geçebilirsiniz.</p>
        `
    },
    terms: {
        title: "Kullanım Şartları",
        content: `
            <h3>1. Kabul Edilen Şartlar</h3>
            <p>Bu web sitesine erişerek ve hizmetlerimizi kullanarak, burada belirtilen genel kullanım kurallarını tamamen kabul etmiş sayılırsınız.</p>
            <h3>2. Fikri Mülkiyet Hakları</h3>
            <p>Sitede yer alan tüm arayüz tasarımları, görsel varlıklar, metinler ve kod mimarisi bütünüyle Nexory Labs'in özel mülkiyetindedir. İzinsiz kopyalanamaz, çoğaltılamaz veya başka projelerde kullanılamaz.</p>
            <h3>3. Sorumluluk Sınırları</h3>
            <p>Nexory Labs, sunulan hizmetlerin her zaman kesintisiz veya %100 hatasız olacağını garanti edemez; ancak endüstri standartlarında en yüksek performansı sağlamak için sürekli çalışır.</p>
            <h3>4. Değişiklik Hakları</h3>
            <p>Nexory Labs, önceden haber vermeksizin kullanım şartlarını ve sitedeki içerikleri değiştirme hakkını saklı tutar.</p>
        `
    }
};

if (legalModal && closeLegalBtn && openLegalBtns) {
    openLegalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const type = btn.getAttribute('data-legal');
            if (legalData[type]) {
                legalTitle.innerText = legalData[type].title;
                legalContent.innerHTML = legalData[type].content;
                legalModal.classList.add('active');
                lenis.stop();
            }
        });
    });

    closeLegalBtn.addEventListener('click', () => {
        legalModal.classList.remove('active');
        lenis.start();
    });

    legalModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('oa-modal-overlay')) {
            legalModal.classList.remove('active');
            lenis.start();
        }
    });
}
