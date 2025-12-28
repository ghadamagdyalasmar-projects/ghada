// ملف: assets/js/index.js

// ======================
// 1. SCROLL ACTIVE NAV LINK
// ======================

// (function() {
//   // استدعاء العناصر
//   var header = document.getElementById('header');
//   var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
//   var sections = [];
  
//   // إنشاء مصفوفة بالأقسام المستهدفة
//   navLinks.forEach(function(link) {
//     var targetId = link.getAttribute('href').substring(1);
//     var targetSection = document.getElementById(targetId);
//     if (targetSection) {
//       sections.push(targetSection);
//     }
//   });
  
//   // تحديد النشط أثناء السكرول
//   function updateActiveNavLink() {
//     var scrollPosition = window.scrollY + 100;
    
//     sections.forEach(function(section) {
//       var sectionTop = section.offsetTop;
//       var sectionHeight = section.offsetHeight;
//       var sectionId = section.getAttribute('id');
      
//       if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
//         // إزالة النشط من جميع الروابط
//         navLinks.forEach(function(link) {
//           link.classList.remove('active');
//           link.setAttribute('aria-current', 'false');
//         });
        
//         // إضافة النشط للرابط المناسب
//         var activeLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
//         if (activeLink) {
//           activeLink.classList.add('active');
//           activeLink.setAttribute('aria-current', 'page');
//         }
//       }
//     });
//   }
  
//   // استدعاء عند السكرول
//   window.addEventListener('scroll', updateActiveNavLink);
  
//   // استدعاء عند التحميل
//   document.addEventListener('DOMContentLoaded', updateActiveNavLink);
// })();

// ======================
// 2. DARK/LIGHT THEME TOGGLE
// ======================

// (function() {
//   var themeToggleBtn = document.getElementById('theme-toggle-button');
//   var htmlElement = document.documentElement;
  
//   // التحقق من التفضيل المحفوظ
//   function getSavedTheme() {
//     return localStorage.getItem('theme');
//   }
  
//   // تطبيق الثيم
//   function applyTheme(theme) {
//     if (theme === 'dark') {
//       htmlElement.classList.add('dark');
//       themeToggleBtn.setAttribute('aria-pressed', 'true');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       htmlElement.classList.remove('dark');
//       themeToggleBtn.setAttribute('aria-pressed', 'false');
//       localStorage.setItem('theme', 'light');
//     }
//   }
  
//   // تبديل الثيم
//   function toggleTheme() {
//     var currentTheme = getSavedTheme();
    
//     if (currentTheme === 'dark') {
//       applyTheme('light');
//     } else {
//       applyTheme('dark');
//     }
//   }
  
//   // التهيئة
//   function initTheme() {
//     var savedTheme = getSavedTheme();
    
//     if (savedTheme) {
//       applyTheme(savedTheme);
//     } else {
//       // إذا لم يكن هناك تفضيل محفوظ، استخدم تفضيل النظام
//       if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
//         applyTheme('dark');
//       } else {
//         applyTheme('light');
//       }
//     }
//   }
  
//   // الاستماع للنقر
//   if (themeToggleBtn) {
//     themeToggleBtn.addEventListener('click', toggleTheme);
//   }
  
//   // التهيئة عند التحميل
//   document.addEventListener('DOMContentLoaded', initTheme);
// })();

// ======================
// 3. PORTFOLIO FILTERING
// ======================

// (function() {
//   var filterButtons = document.querySelectorAll('.portfolio-filter');
//   var portfolioItems = document.querySelectorAll('.portfolio-item');
  
//   // فلترة العناصر
//   function filterPortfolio(category) {
//     portfolioItems.forEach(function(item) {
//       var itemCategory = item.getAttribute('data-category');
      
//       if (category === 'all' || itemCategory === category) {
//         item.style.display = 'block';
//         setTimeout(function() {
//           item.style.opacity = '1';
//           item.style.transform = 'scale(1)';
//         }, 50);
//       } else {
//         item.style.opacity = '0';
//         item.style.transform = 'scale(0.8)';
//         setTimeout(function() {
//           item.style.display = 'none';
//         }, 300);
//       }
//     });
//   }
  
//   // تحديث الأزرار النشطة
//   function updateActiveFilter(activeButton) {
//     filterButtons.forEach(function(btn) {
//       btn.classList.remove('active');
//       btn.removeAttribute('aria-pressed');
//       btn.style.background = '';
//     });
    
//     activeButton.classList.add('active');
//     activeButton.setAttribute('aria-pressed', 'true');
//     activeButton.style.background = 'linear-gradient(to right, var(--color-primary), var(--color-secondary))';
//   }
  
//   // إضافة مستمعات الأحداث
//   filterButtons.forEach(function(button) {
//     button.addEventListener('click', function() {
//       var category = this.getAttribute('data-filter');
//       filterPortfolio(category);
//       updateActiveFilter(this);
//     });
//   });
// })();

// ======================
// 4. TESTIMONIALS CAROUSEL
// ======================

// (function() {
//   var carousel = document.getElementById('testimonials-carousel');
//   var prevBtn = document.getElementById('prev-testimonial');
//   var nextBtn = document.getElementById('next-testimonial');
//   var indicators = document.querySelectorAll('.carousel-indicator');
//   var cards = document.querySelectorAll('.testimonial-card');
  
//   if (!carousel || !cards.length) return;
  
//   var cardWidth = cards[0].offsetWidth;
//   var currentIndex = 0;
//   var cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
//   var maxIndex = Math.max(0, cards.length - cardsPerView);
  
//   // تحديث المؤشرات
//   function updateIndicators() {
//     var indicatorIndex = Math.floor(currentIndex / cardsPerView);
    
//     indicators.forEach(function(indicator, index) {
//       if (index === indicatorIndex) {
//         indicator.classList.add('bg-accent');
//         indicator.setAttribute('aria-selected', 'true');
//       } else {
//         indicator.classList.remove('bg-accent');
//         indicator.setAttribute('aria-selected', 'false');
//       }
//     });
//   }
  
//   // تحريك الكاروسيل
//   function moveCarousel() {
//     var translateX = -currentIndex * (cardWidth + 32);
//     carousel.style.transform = 'translateX(' + translateX + 'px)';
//     updateIndicators();
//   }
  
//   // التالي
//   function nextSlide() {
//     currentIndex = Math.min(currentIndex + cardsPerView, maxIndex);
//     moveCarousel();
//   }
  
//   // السابق
//   function prevSlide() {
//     currentIndex = Math.max(currentIndex - cardsPerView, 0);
//     moveCarousel();
//   }
  
//   // الانتقال لمؤشر معين
//   function goToSlide(index) {
//     currentIndex = index * cardsPerView;
//     moveCarousel();
//   }
  
//   // إعادة حساب عند تغيير الحجم
//   function handleResize() {
//     cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
//     maxIndex = Math.max(0, cards.length - cardsPerView);
//     currentIndex = Math.min(currentIndex, maxIndex);
//     cardWidth = cards[0].offsetWidth;
//     moveCarousel();
//   }
  
//   // إضافة مستمعات الأحداث
//   if (prevBtn) prevBtn.addEventListener('click', prevSlide);
//   if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
//   indicators.forEach(function(indicator, index) {
//     indicator.addEventListener('click', function() {
//       goToSlide(index);
//     });
//   });
  
//   window.addEventListener('resize', handleResize);
  
//   // التشغيل التلقائي
//   var autoSlideInterval = setInterval(nextSlide, 5000);
  
//   // إيقاف التشغيل التلقائي عند التمرير
//   carousel.addEventListener('mouseenter', function() {
//     clearInterval(autoSlideInterval);
//   });
  
//   carousel.addEventListener('mouseleave', function() {
//     autoSlideInterval = setInterval(nextSlide, 5000);
//   });
  
//   // التهيئة
//   document.addEventListener('DOMContentLoaded', function() {
//     moveCarousel();
//   });
// })();

// ======================
// 5. SETTINGS SIDEBAR
// ======================
// ======================
// 9. COLOR PICKER - الدوائر الملونة
// ======================

// (function() {
//   var themeColorsGrid = document.getElementById('theme-colors-grid');
//   var colorToggleBtn = document.getElementById('color-toggle-button');
//   var colorsPanel = document.getElementById('colors-panel');
  
//   if (!themeColorsGrid) return;
  
//   // ألوان الثيم المختلفة
//   var themeColors = [
//     { name: 'Primary', value: '#6366f1' },
//     { name: 'Secondary', value: '#8b5cf6' },
//     { name: 'Accent', value: '#a855f7' },
//     { name: 'Emerald', value: '#10b981' },
//     { name: 'Rose', value: '#f43f5e' },
//     { name: 'Amber', value: '#f59e0b' },
//     { name: 'Indigo', value: '#6366f1' },
//     { name: 'Purple', value: '#8b5cf6' }
//   ];
  
//   // إنشاء الدوائر الملونة
//   function createColorCircles() {
//     themeColorsGrid.innerHTML = '';
    
//     themeColors.forEach(function(color, index) {
//       var circle = document.createElement('button');
//       circle.className = 'color-circle w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer';
//       circle.style.backgroundColor = color.value;
//       circle.setAttribute('data-color', color.value);
//       circle.setAttribute('data-name', color.name);
//       circle.setAttribute('aria-label', 'لون ' + color.name);
//       circle.setAttribute('type', 'button');
      
//       // إضافة أيقونة ✓ للون النشط
//       var checkIcon = document.createElement('i');
//       checkIcon.className = 'fa-solid fa-check text-white text-xs opacity-0';
//       circle.appendChild(checkIcon);
      
//       // عند الضغط على اللون
//       circle.addEventListener('click', function() {
//         changeThemeColor(color.value);
//         updateActiveColorCircle(this);
//       });
      
//       themeColorsGrid.appendChild(circle);
//     });
//   }
  
//   // تغيير لون الثيم
//   function changeThemeColor(color) {
//     // تغيير CSS Custom Properties
//     document.documentElement.style.setProperty('--color-primary', color);
//     document.documentElement.style.setProperty('--color-secondary', mixColors(color, 0.7));
//     document.documentElement.style.setProperty('--color-accent', mixColors(color, 0.5));
    
//     // حفظ في localStorage
//     localStorage.setItem('themeColor', color);
//   }
  
//   // خلط الألوان (لإنشاء ألوان متناسقة)
//   function mixColors(hex, weight) {
//     // كود بسيط لخلط الألوان
//     var r = parseInt(hex.slice(1, 3), 16);
//     var g = parseInt(hex.slice(3, 5), 16);
//     var b = parseInt(hex.slice(5, 7), 16);
    
//     r = Math.floor(r * weight + 255 * (1 - weight));
//     g = Math.floor(g * weight + 255 * (1 - weight));
//     b = Math.floor(b * weight + 255 * (1 - weight));
    
//     return '#' + r.toString(16).padStart(2, '0') + 
//                  g.toString(16).padStart(2, '0') + 
//                  b.toString(16).padStart(2, '0');
//   }
  
//   // تحديث الدائرة النشطة
//   function updateActiveColorCircle(activeCircle) {
//     var allCircles = themeColorsGrid.querySelectorAll('.color-circle');
    
//     allCircles.forEach(function(circle) {
//       var checkIcon = circle.querySelector('i');
//       circle.style.borderColor = 'white';
//       circle.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
//       checkIcon.classList.remove('opacity-100');
//       checkIcon.classList.add('opacity-0');
//     });
    
//     activeCircle.style.borderColor = 'var(--color-primary)';
//     activeCircle.style.boxShadow = '0 0 0 3px var(--color-primary), 0 2px 10px rgba(0,0,0,0.3)';
    
//     var activeCheckIcon = activeCircle.querySelector('i');
//     activeCheckIcon.classList.remove('opacity-0');
//     activeCheckIcon.classList.add('opacity-100');
//   }
  
//   // التهيئة عند التحميل
//   function initColorPicker() {
//     createColorCircles();
    
//     // تحميل اللون المحفوظ
//     var savedColor = localStorage.getItem('themeColor');
//     if (savedColor) {
//       changeThemeColor(savedColor);
      
//       // تحديد الدائرة النشطة
//       var circles = themeColorsGrid.querySelectorAll('.color-circle');
//       circles.forEach(function(circle) {
//         if (circle.getAttribute('data-color') === savedColor) {
//           updateActiveColorCircle(circle);
//         }
//       });
//     }
//   }
  
//   // التهيئة
//   document.addEventListener('DOMContentLoaded', initColorPicker);
// })();
// (function() {
//   var settingsToggle = document.getElementById('settings-toggle');
//   var settingsSidebar = document.getElementById('settings-sidebar');
//   var closeSettings = document.getElementById('close-settings');
//   var fontOptions = document.querySelectorAll('.font-option');
//   var resetSettingsBtn = document.getElementById('reset-settings');
  
//   // فتح/إغلاق السايدبار
//   function toggleSidebar() {
//     var isOpen = settingsSidebar.classList.contains('translate-x-full');
    
//     if (isOpen) {
//       settingsSidebar.classList.remove('translate-x-full');
//       settingsToggle.setAttribute('aria-expanded', 'true');
//       settingsSidebar.setAttribute('aria-hidden', 'false');
//     } else {
//       settingsSidebar.classList.add('translate-x-full');
//       settingsToggle.setAttribute('aria-expanded', 'false');
//       settingsSidebar.setAttribute('aria-hidden', 'true');
//     }
//   }
  
//   // تغيير الخط
//   function changeFont(font) {
//     var body = document.body;
    
//     // إزالة كل كلاسات الخطوط
//     body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
    
//     // إضافة الخط المحدد
//     body.classList.add('font-' + font);
    
//     // تحديث الأزرار النشطة
//     fontOptions.forEach(function(option) {
//       var optionFont = option.getAttribute('data-font');
      
//       if (optionFont === font) {
//         option.classList.add('active');
//         option.setAttribute('aria-checked', 'true');
//       } else {
//         option.classList.remove('active');
//         option.setAttribute('aria-checked', 'false');
//       }
//     });
    
//     // حفظ التفضيل
//     localStorage.setItem('selectedFont', font);
//   }
  
//   // إعادة الضبط
//   function resetSettings() {
//     // إعادة الخط الافتراضي
//     changeFont('tajawal');
    
//     // إعادة ألوان الثيم الافتراضية (يمكن إضافتها لاحقاً)
    
//     // حفظ الإعدادات
//     localStorage.setItem('selectedFont', 'tajawal');
    
//     // إغلاق السايدبار
//     settingsSidebar.classList.add('translate-x-full');
//     settingsToggle.setAttribute('aria-expanded', 'false');
//   }
  
//   // التهيئة عند التحميل
//   function initSettings() {
//     var savedFont = localStorage.getItem('selectedFont');
    
//     if (savedFont) {
//       changeFont(savedFont);
//     }
//   }
  
//   // إضافة مستمعات الأحداث
//   if (settingsToggle) {
//     settingsToggle.addEventListener('click', toggleSidebar);
//   }
  
//   if (closeSettings) {
//     closeSettings.addEventListener('click', function() {
//       settingsSidebar.classList.add('translate-x-full');
//       settingsToggle.setAttribute('aria-expanded', 'false');
//     });
//   }
  
//   fontOptions.forEach(function(option) {
//     option.addEventListener('click', function() {
//       var font = this.getAttribute('data-font');
//       changeFont(font);
//     });
//   });
  
//   if (resetSettingsBtn) {
//     resetSettingsBtn.addEventListener('click', resetSettings);
//   }
  
//   // إغلاق السايدبار عند النقر خارجها
//   document.addEventListener('click', function(event) {
//     if (!settingsSidebar.contains(event.target) && 
//         !settingsToggle.contains(event.target) && 
//         !settingsSidebar.classList.contains('translate-x-full')) {
//       settingsSidebar.classList.add('translate-x-full');
//       settingsToggle.setAttribute('aria-expanded', 'false');
//     }
//   });
  
//   // التهيئة
//   document.addEventListener('DOMContentLoaded', initSettings);
// })();

// ======================
// 6. SCROLL TO TOP BUTTON
// ======================

// (function() {
//   var scrollToTopBtn = document.getElementById('scroll-to-top');
  
//   // التحكم في ظهور الزر
//   function toggleScrollToTopButton() {
//     if (window.scrollY > 300) {
//       scrollToTopBtn.style.opacity = '1';
//       scrollToTopBtn.style.visibility = 'visible';
//       scrollToTopBtn.style.transform = 'translateY(0)';
//     } else {
//       scrollToTopBtn.style.opacity = '0';
//       scrollToTopBtn.style.visibility = 'hidden';
//       scrollToTopBtn.style.transform = 'translateY(20px)';
//     }
//   }
  
//   // التمرير للأعلى
//   function scrollToTop() {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   }
  
//   // إضافة مستمعات الأحداث
//   if (scrollToTopBtn) {
//     window.addEventListener('scroll', toggleScrollToTopButton);
//     scrollToTopBtn.addEventListener('click', scrollToTop);
//   }
  
//   // التهيئة
//   document.addEventListener('DOMContentLoaded', toggleScrollToTopButton);
// })();

// ======================
// 7. FORM SELECT DROPDOWNS
// ======================

// (function() {
//   var customSelects = document.querySelectorAll('.custom-select');
  
//   customSelects.forEach(function(select) {
//     var optionsContainer = select.nextElementSibling;
//     var options = optionsContainer.querySelectorAll('.custom-option');
//     var selectedText = select.querySelector('.selected-text');
//     var arrowIcon = select.querySelector('.fa-chevron-down');
    
//     // فتح/إغلاق القائمة
//     function toggleOptions() {
//       var isOpen = optionsContainer.style.display === 'block';
      
//       if (isOpen) {
//         optionsContainer.style.display = 'none';
//         select.setAttribute('aria-expanded', 'false');
//         if (arrowIcon) arrowIcon.style.transform = 'rotate(0deg)';
//       } else {
//         // إغلاق جميع القوائم الأخرى أولاً
//         document.querySelectorAll('.custom-options').forEach(function(otherOptions) {
//           otherOptions.style.display = 'none';
//         });
        
//         optionsContainer.style.display = 'block';
//         select.setAttribute('aria-expanded', 'true');
//         if (arrowIcon) arrowIcon.style.transform = 'rotate(180deg)';
//       }
//     }
    
//     // اختيار خيار
//     function selectOption(option) {
//       var value = option.getAttribute('data-value');
//       selectedText.textContent = value;
//       selectedText.style.color = '';
      
//       // تحديث الـ data-value في الـ select
//       select.setAttribute('data-value', value);
      
//       toggleOptions();
//     }
    
//     // إضافة مستمعات الأحداث
//     select.addEventListener('click', function(e) {
//       e.stopPropagation();
//       toggleOptions();
//     });
    
//     options.forEach(function(option) {
//       option.addEventListener('click', function() {
//         selectOption(this);
//       });
//     });
    
//     // إغلاق عند النقر خارج
//     document.addEventListener('click', function() {
//       optionsContainer.style.display = 'none';
//       select.setAttribute('aria-expanded', 'false');
//       if (arrowIcon) arrowIcon.style.transform = 'rotate(0deg)';
//     });
//   });
// })();

// ======================
// 8. FORM SUBMISSION
// ======================

// (function() {
//   var contactForm = document.querySelector('#contact form');
  
//   if (contactForm) {
//     contactForm.addEventListener('submit', function(e) {
//       e.preventDefault();
      
//       // جمع البيانات من النموذج
//       var formData = {
//         name: document.getElementById('full-name').value,
//         email: document.getElementById('email').value,
//         phone: document.getElementById('phone').value,
//         projectType: document.querySelector('.custom-select[data-name="project-type"]').getAttribute('data-value') || '',
//         budget: document.querySelector('.custom-select[data-name="budget"]').getAttribute('data-value') || '',
//         details: document.getElementById('project-details').value
//       };
      
//       // هنا يمكنك إرسال البيانات لسيرفر أو عرض رسالة نجاح
//       alert('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.');
//       contactForm.reset();
      
//       // إعادة تعيين القوائم المنسدلة
//       var selectTexts = document.querySelectorAll('.selected-text');
//       selectTexts.forEach(function(text) {
//         text.textContent = text.textContent.includes('اختر') ? text.textContent : 
//                          text.getAttribute('data-name') === 'project-type' ? 'اختر نوع المشروع' : 'اختر الميزانية';
//         text.style.color = 'var(--color-slate-500)';
//       });
//     });
//   }
// })();