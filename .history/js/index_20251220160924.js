
// ============================================
// 1. NAVBAR ACTIVE LINK ON SCROLL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // الحصول على جميع روابط التنقل
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    
    // دالة لتحديد الرابط النشط
    function setActiveLink() {
        let current = '';
        const scrollY = window.pageYOffset;
        
        // تحديد القسم الحالي بناءً على موضع التمرير
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // إزالة النشط من جميع الروابط وإضافته للرابط الحالي
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // استدعاء الدالة عند التمرير وتحميل الصفحة
    window.addEventListener('scroll', setActiveLink);
    window.addEventListener('load', setActiveLink);
    
    // ============================================
    // 2. DARK/LIGHT THEME TOGGLE
    // ============================================
    const themeToggleButton = document.getElementById('theme-toggle-button');
    const themeToggleCircle = document.querySelector('.theme-toggle-circle');
    const htmlElement = document.documentElement;
    
    // التحقق من التفضيل المحفوظ
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // تطبيق الثيم المحفوظ
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark');
        themeToggleButton.setAttribute('aria-pressed', 'true');
        themeToggleCircle.classList.add('dark:translate-x-8');
    } else {
        htmlElement.classList.remove('dark');
        themeToggleButton.setAttribute('aria-pressed', 'false');
        themeToggleCircle.classList.remove('dark:translate-x-8');
    }
    
    // دالة تبديل الثيم
    function toggleTheme() {
        if (htmlElement.classList.contains('dark')) {
            // التبديل إلى الوضع الفاتح
            htmlElement.classList.remove('dark');
            themeToggleButton.setAttribute('aria-pressed', 'false');
            themeToggleCircle.classList.remove('dark:translate-x-8');
            localStorage.setItem('theme', 'light');
        } else {
            // التبديل إلى الوضع الداكن
            htmlElement.classList.add('dark');
            themeToggleButton.setAttribute('aria-pressed', 'true');
            themeToggleCircle.classList.add('dark:translate-x-8');
            localStorage.setItem('theme', 'dark');
        }
    }
    
    // إضافة حدث النقر على زر تبديل الثيم
    themeToggleButton.addEventListener('click', toggleTheme);
    
    // ============================================
    // 3. PORTFOLIO FILTERING
    // ============================================
    const portfolioFilters = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // دالة لتصفية المشاريع
    function filterPortfolio(category) {
        portfolioItems.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // تحديث الأزرار النشطة
        portfolioFilters.forEach(button => {
            button.classList.remove('active');
            button.setAttribute('aria-pressed', 'false');
            
            if (button.getAttribute('data-filter') === category) {
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');
                
                // إضافة التدرج اللوني للزر النشط
                button.classList.add('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
                button.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
            } else {
                // إعادة الأزرار غير النشطة إلى حالتها الأصلية
                button.classList.remove('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
                button.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
            }
        });
    }
    
    // إضافة أحداث النقر على أزرار التصفية
    portfolioFilters.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            filterPortfolio(filterValue);
        });
    });
    
    // ============================================
    // 4. TESTIMONIALS CAROUSEL
    // ============================================
    // const carousel = document.getElementById('testimonials-carousel');
    // const prevButton = document.getElementById('prev-testimonial');
    // const nextButton = document.getElementById('next-testimonial');
    // const indicators = document.querySelectorAll('.carousel-indicator');
    // const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // if (carousel && testimonialCards.length > 0) {
    //     let currentIndex = 0;
    //     const cardWidth = testimonialCards[0].offsetWidth;
    //     const gap = 32; // المسافة بين العناصر (gap-8 = 2rem = 32px)
    //     const totalCards = testimonialCards.length;
    //     const visibleCards = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
        
    //     // دالة لتحديث الكاروسيل
    //     function updateCarousel() {
    //         const translateX = -currentIndex * (cardWidth + gap);
    //         carousel.style.transform = `translateX(${translateX}px)`;
            
    //         // تحديث المؤشرات
    //         indicators.forEach((indicator, index) => {
    //             if (index === currentIndex) {
    //                 indicator.classList.add('bg-accent');
    //                 indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
    //                 indicator.setAttribute('aria-selected', 'true');
    //             } else {
    //                 indicator.classList.remove('bg-accent');
    //                 indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
    //                 indicator.setAttribute('aria-selected', 'false');
    //             }
    //         });
    //     }
        
    //     // الزر التالي
    //     if (nextButton) {
    //         nextButton.addEventListener('click', function() {
    //             currentIndex = (currentIndex + 1) % Math.max(1, totalCards - visibleCards + 1);
    //             updateCarousel();
    //         });
    //     }
        
    //     // الزر السابق
    //     if (prevButton) {
    //         prevButton.addEventListener('click', function() {
    //             currentIndex = currentIndex === 0 ? Math.max(0, totalCards - visibleCards) : currentIndex - 1;
    //             updateCarousel();
    //         });
    //     }
        
    //     // المؤشرات
    //     indicators.forEach((indicator, index) => {
    //         indicator.addEventListener('click', function() {
    //             currentIndex = index;
    //             updateCarousel();
    //         });
    //     });
        
    //     // تحديث الكاروسيل عند تغيير حجم النافذة
    //     window.addEventListener('resize', function() {
    //         const newVisibleCards = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
    //         if (currentIndex > Math.max(0, totalCards - newVisibleCards)) {
    //             currentIndex = Math.max(0, totalCards - newVisibleCards);
    //         }
    //         updateCarousel();
    //     });
        
    //     // التمرير التلقائي (اختياري)
    //     let autoSlide = setInterval(() => {
    //         currentIndex = (currentIndex + 1) % Math.max(1, totalCards - visibleCards + 1);
    //         updateCarousel();
    //     }, 5000);
        
    //     // إيقاف التمرير التلقائي عند التفاعل
    //     carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
    //     carousel.addEventListener('mouseleave', () => {
    //         autoSlide = setInterval(() => {
    //             currentIndex = (currentIndex + 1) % Math.max(1, totalCards - visibleCards + 1);
    //             updateCarousel();
    //         }, 5000);
    //     });
    // }
    var carousel = document.getElementById('testimonials-carousel');
var nextBtn = document.getElementById('next-testimonial');
var prevBtn = document.getElementById('prev-testimonial');
var indicators = document.querySelectorAll('.carousel-indicator'); 
var cards = document.querySelectorAll('.testimonial-card');                                                                                                 var currentIndex = 0;
var totalCards = cards.length;

function getVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2; 
    return 1;                               
}

function updateCarousel() {
    var visible = getVisibleCount();
    var maxIndex = totalCards - visible;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;
    var movePercentage = currentIndex * (100 / visible);
    carousel.style.transform = 'translateX(' + movePercentage + '%)';
    updateIndicators();
}

function updateIndicators() {
    for (var i = 0; i < indicators.length; i++) {
        var dot = indicators[i];
        var dotIndex = parseInt(dot.getAttribute('data-index'));
        dot.style.transform = 'scale(1)'; 
        dot.style.opacity = '0.5';
        dot.style.transition = 'all 0.3s ease'; 
        dot.classList.remove('bg-accent');
        dot.classList.add('bg-slate-400', 'dark:bg-slate-600');
        dot.setAttribute('aria-selected', 'false');
        if (dotIndex === currentIndex || (currentIndex >= 3 && dotIndex === 3)) {
            dot.style.transform = 'scale(1.4)'; 
            dot.style.opacity = '1';
            dot.classList.remove('bg-slate-400', 'dark:bg-slate-600');
            dot.classList.add('bg-accent');
            dot.setAttribute('aria-selected', 'true');
        }
    }
}

nextBtn.onclick = function() {
    var visible = getVisibleCount();
    if (currentIndex < totalCards - visible) {
        currentIndex++;
    } else {
        currentIndex = 0; 
    }
    updateCarousel();
};

prevBtn.onclick = function() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        var visible = getVisibleCount();
        currentIndex = totalCards - visible; 
    }
    updateCarousel();
};

for (var i = 0; i < indicators.length; i++) {
    indicators[i].onclick = function() {
        var dotIndex = parseInt(this.getAttribute('data-index'));
        currentIndex = dotIndex;
        updateCarousel();
    };
}

window.addEventListener('resize', function() {
    updateCarousel();
});
updateCarousel();
    // ============================================
    // 5. SETTINGS SIDEBAR (CUSTOMIZATION)
    // ============================================
    const settingsToggle = document.getElementById('settings-toggle');
    const settingsSidebar = document.getElementById('settings-sidebar');
    const closeSettings = document.getElementById('close-settings');
    const resetSettings = document.getElementById('reset-settings');
    const fontOptions = document.querySelectorAll('.font-option');
    const themeColorsGrid = document.getElementById('theme-colors-grid');
    
    // فتح/إغلاق شريط الإعدادات
    if (settingsToggle && settingsSidebar) {
        settingsToggle.addEventListener('click', function() {
            settingsSidebar.classList.remove('translate-x-full');
            settingsSidebar.setAttribute('aria-hidden', 'false');
            this.setAttribute('aria-expanded', 'true');
        });
        
        closeSettings.addEventListener('click', function() {
            settingsSidebar.classList.add('translate-x-full');
            settingsSidebar.setAttribute('aria-hidden', 'true');
            settingsToggle.setAttribute('aria-expanded', 'false');
        });
    }
    
    // تغيير الخطوط
    fontOptions.forEach(option => {
        option.addEventListener('click', function() {
            const selectedFont = this.getAttribute('data-font');
            
            // تحديث واجهة المستخدم
            fontOptions.forEach(opt => {
                opt.classList.remove('active');
                opt.setAttribute('aria-checked', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-checked', 'true');
            
            // تطبيق الخط على الجسم
            document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
            document.body.classList.add(`font-${selectedFont}`);
            
            // حفظ التفضيل
            localStorage.setItem('selectedFont', selectedFont);
        });
    });
    
    // تطبيق الخط المحفوظ
    const savedFont = localStorage.getItem('selectedFont') || 'tajawal';
    document.body.classList.add(`font-${savedFont}`);
    fontOptions.forEach(option => {
        if (option.getAttribute('data-font') === savedFont) {
            option.classList.add('active');
            option.setAttribute('aria-checked', 'true');
        }
    });
    
    // إنشاء أزرار ألوان الثيم
    const themeColors = [
         { name: 'بنفسجي', primary: '#8b5cf6', secondary: '#7c3aed', accent: '#a78bfa' },
        { name: 'أحمر', primary: '#ef0baeff', secondary: '#dc2626', accent: '#f9894cff' },
        { name: 'أخضر', primary: '#10b981', secondary: '#059669', accent: '#34d399' },
        { name: 'سماوي', primary: '#06b6d4', secondary: '#0891b2', accent: '#22d3ee' },
       { name: 'أحمر', primary: '#ef4444', secondary: '#dc2626', accent: '#f87171' },
       { name: 'برتقالي', primary: '#f8b31eff', secondary: '#ff7328ff', accent: '#f8b31eff' },
    ];
    
    if (themeColorsGrid) {
        themeColors.forEach((color, index) => {
            const colorButton = document.createElement('button');
            colorButton.className = 'w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-md hover:scale-110 transition-transform duration-300 cursor-pointer';
            colorButton.style.backgroundColor = color.primary;
            colorButton.setAttribute('aria-label', `تغيير اللون إلى ${color.name}`);
            colorButton.setAttribute('data-color-index', index);
            
            colorButton.addEventListener('click', function() {
                // تطبيق الألوان الجديدة
                document.documentElement.style.setProperty('--color-primary', color.primary);
                document.documentElement.style.setProperty('--color-secondary', color.secondary);
                document.documentElement.style.setProperty('--color-accent', color.accent);
                
                // حفظ التفضيل
                localStorage.setItem('themeColors', JSON.stringify(color));
            });
            
            themeColorsGrid.appendChild(colorButton);
        });
        
        // تطبيق الألوان المحفوظة
        const savedColors = localStorage.getItem('themeColors');
        if (savedColors) {
            const colors = JSON.parse(savedColors);
            document.documentElement.style.setProperty('--color-primary', colors.primary);
            document.documentElement.style.setProperty('--color-secondary', colors.secondary);
            document.documentElement.style.setProperty('--color-accent', colors.accent);
        }
    }
    
    // إعادة ضبط الإعدادات
    if (resetSettings) {
        resetSettings.addEventListener('click', function() {
            // إعادة الخط الافتراضي
            document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
            document.body.classList.add('font-tajawal');
            localStorage.setItem('selectedFont', 'tajawal');
            
            // إعادة الألوان الافتراضية
            document.documentElement.style.setProperty('--color-primary', '#6366f1');
            document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
            document.documentElement.style.setProperty('--color-accent', '#ec4899');
            localStorage.removeItem('themeColors');
            
            // تحديث واجهة المستخدم
            fontOptions.forEach(option => {
                option.classList.remove('active');
                option.setAttribute('aria-checked', 'false');
                if (option.getAttribute('data-font') === 'tajawal') {
                    option.classList.add('active');
                    option.setAttribute('aria-checked', 'true');
                }
            });
            
            alert('تم إعادة الإعدادات إلى حالتها الأصلية');
        });
    }
    
    // ============================================
    // 6. SCROLL TO TOP BUTTON
    // ============================================
    const scrollToTopButton = document.getElementById('scroll-to-top');
    
    if (scrollToTopButton) {
        // إظهار/إخفاء الزر عند التمرير
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopButton.style.opacity = '1';
                scrollToTopButton.style.visibility = 'visible';
            } else {
                scrollToTopButton.style.opacity = '0';
                scrollToTopButton.style.visibility = 'hidden';
            }
        });
        
        // حدث النقر للعودة للأعلى
        scrollToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // 7. CONTACT FORM SUBMISSION
    // ============================================
    const contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');
    const customSelects = document.querySelectorAll('.custom-select');
    
    // تفعيل الـ Custom Selects
    customSelects.forEach(select => {
        const selectedText = select.querySelector('.selected-text');
        const optionsContainer = select.nextElementSibling;
        const options = optionsContainer.querySelectorAll('.custom-option');
        
        // فتح/إغلاق قائمة الخيارات
        select.addEventListener('click', function(e) {
            e.stopPropagation();
            const isOpen = optionsContainer.style.display === 'block';
            
            // إغلاق جميع القوائم المفتوحة
            document.querySelectorAll('.custom-options').forEach(container => {
                container.style.display = 'none';
                container.previousElementSibling.setAttribute('aria-expanded', 'false');
            });
            
            if (!isOpen) {
                optionsContainer.style.display = 'block';
                this.setAttribute('aria-expanded', 'true');
            }
        });
        
        // اختيار خيار
        options.forEach(option => {
            option.addEventListener('click', function() {
                selectedText.textContent = this.textContent;
                selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
                selectedText.classList.add('text-slate-800', 'dark:text-white');
                
                optionsContainer.style.display = 'none';
                select.setAttribute('aria-expanded', 'false');
                
                // إضافة قيمة للحقل المخفي (إن وجد)
                const hiddenInput = document.querySelector(`input[name="${select.getAttribute('data-name')}"]`);
                if (hiddenInput) {
                    hiddenInput.value = this.getAttribute('data-value');
                }
            });
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function() {
            optionsContainer.style.display = 'none';
            select.setAttribute('aria-expanded', 'false');
        });
    });
    
    // إرسال النموذج
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع البيانات من النموذج
            const formData = {
                name: document.getElementById('full-name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                projectType: document.querySelector('.custom-select[data-name="project-type"] .selected-text').textContent,
                budget: document.querySelector('.custom-select[data-name="budget"] .selected-text').textContent,
                details: document.getElementById('project-details').value
            };
            
            // هنا يمكن إضافة كود لإرسال البيانات إلى الخادم
            // مثال: fetch('your-api-endpoint', { method: 'POST', body: JSON.stringify(formData) })
            
            // عرض رسالة نجاح
            alert('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.');
            
            // إعادة تعيين النموذج
            contactForm.reset();
            
            // إعادة تعيين الـ Selects
            document.querySelectorAll('.selected-text').forEach(text => {
                text.textContent = text.textContent.includes('اختر') ? text.textContent : 'اختر نوع المشروع';
                text.classList.add('text-slate-500', 'dark:text-slate-400');
                text.classList.remove('text-slate-800', 'dark:text-white');
            });
        });
    }
    
    // ============================================
    // 8. SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 9. ANIMATIONS ON SCROLL (اختياري)
    // ============================================
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.timeline-card-left, .timeline-card-right, .portfolio-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // تطبيق الأنيميشنز الأولية
    document.querySelectorAll('.timeline-card-left, .timeline-card-right, .portfolio-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    window.addEventListener('load', animateOnScroll);
});
// ============================================
// DYNAMIC SHADOW - يتغير مع ألوان الثيم
// ============================================

function updateHeroImageShadow() {
    const heroImage = document.querySelector('#hero-section .relative.z-10 .rounded-full');
    
    if (!heroImage) return;
    
    // الحصول على لون الثيم الحالي من CSS variables
    const primaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-primary').trim();
    
    const secondaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-secondary').trim();
    
    // تحويل HEX إلى RGBA للشفافية
    function hexToRgba(hex, opacity = 0.5) {
        hex = hex.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    
    // تطبيق شادو ديناميكي باستخدام ألوان الثيم
    heroImage.style.boxShadow = `
        0 0 40px ${hexToRgba(primaryColor, 0.5)},
        0 0 80px ${hexToRgba(secondaryColor, 0.3)}
    `;
    
    // تأثير hover ديناميكي
    heroImage.onmouseenter = function() {
        this.style.boxShadow = `
            0 0 60px ${hexToRgba(primaryColor, 0.7)},
            0 0 100px ${hexToRgba(secondaryColor, 0.4)}
        `;
        this.style.transform = 'scale(1.02)';
    };
    
    heroImage.onmouseleave = function() {
        this.style.boxShadow = `
            0 0 40px ${hexToRgba(primaryColor, 0.5)},
            0 0 80px ${hexToRgba(secondaryColor, 0.3)}
        `;
        this.style.transform = 'scale(1)';
    };
}

// تشغيل عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', updateHeroImageShadow);

// تحديث الشادو عند تغيير الألوان
document.querySelectorAll('#theme-colors-grid button').forEach(button => {
    button.addEventListener('click', function() {
        setTimeout(updateHeroImageShadow, 100);
    });
});

// تحديث عند تغيير الثيم (Dark/Light)
document.getElementById('theme-toggle-button')?.addEventListener('click', function() {
    setTimeout(updateHeroImageShadow, 300);
});
// ============================================
// INITIALIZATION
// ============================================
console.log('Portfolio JS Loaded Successfully!');