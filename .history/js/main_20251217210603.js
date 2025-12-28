// main.js

// ============================================
// 1. ACTIVE NAV LINKS أثناء الـ Scroll
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // الحصول على جميع روابط التنقل
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('section[id]');
  
  // دالة لتحديد الرابط النشط
  function updateActiveNavLink() {
    var scrollPosition = window.scrollY + 100;
    
    sections.forEach(function(section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.clientHeight;
      var sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // إزالة النشاط من جميع الروابط
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        });
        
        // إضافة النشط للرابط المناسب
        var activeLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
        if (activeLink) {
          activeLink.classList.add('active');
          activeLink.setAttribute('aria-current', 'page');
        }
      }
    });
  }
  
  // استدعاء الدالة عند التمرير
  window.addEventListener('scroll', updateActiveNavLink);
  
  // استدعاء الدالة عند التحميل
  updateActiveNavLink();
});

// ============================================
// 2. DARK/LIGHT THEME TOGGLE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var themeToggleButton = document.getElementById('theme-toggle-button');
  var themeToggleCircle = document.querySelector('.theme-toggle-circle');
  var htmlElement = document.documentElement;
  
  // التحقق من الوضع المحفوظ
  var savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    htmlElement.classList.add('dark');
    themeToggleButton.setAttribute('aria-pressed', 'true');
  } else {
    htmlElement.classList.remove('dark');
    themeToggleButton.setAttribute('aria-pressed', 'false');
  }
  
  // تغيير الوضع عند النقر
  themeToggleButton.addEventListener('click', function() {
    if (htmlElement.classList.contains('dark')) {
      // تغيير إلى الوضع الفاتح
      htmlElement.classList.remove('dark');
      themeToggleButton.setAttribute('aria-pressed', 'false');
      localStorage.setItem('theme', 'light');
    } else {
      // تغيير إلى الوضع الداكن
      htmlElement.classList.add('dark');
      themeToggleButton.setAttribute('aria-pressed', 'true');
      localStorage.setItem('theme', 'dark');
    }
  });
});

// ============================================
// 3. PORTFOLIO FILTERING (بدون Bootstrap)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var filterButtons = document.querySelectorAll('.portfolio-filter');
  var portfolioItems = document.querySelectorAll('.portfolio-item');
  
  // دالة للفلترة
  function filterPortfolio(category) {
    portfolioItems.forEach(function(item) {
      if (category === 'all' || item.getAttribute('data-category') === category) {
        item.style.display = 'block';
        setTimeout(function() {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(function() {
          item.style.display = 'none';
        }, 300);
      }
    });
  }
  
  // إضافة event listeners للأزرار
  filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      // إزالة النشط من جميع الأزرار
      filterButtons.forEach(function(btn) {
        btn.classList.remove('active');
        btn.removeAttribute('aria-pressed');
      });
      
      // إضافة النشط للزر المحدد
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');
      
      // تطبيق الفلترة
      var filterValue = this.getAttribute('data-filter');
      filterPortfolio(filterValue);
    });
  });
});

// ============================================
// 4. TESTIMONIALS CAROUSEL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var carousel = document.getElementById('testimonials-carousel');
  var carouselItems = document.querySelectorAll('.testimonial-card');
  var prevButton = document.getElementById('prev-testimonial');
  var nextButton = document.getElementById('next-testimonial');
  var indicators = document.querySelectorAll('.carousel-indicator');
  
  var currentIndex = 0;
  var itemsPerView = getItemsPerView();
  var totalItems = carouselItems.length;
  
  // تحديد عدد العناصر المعروضة حسب حجم الشاشة
  function getItemsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }
  
  // تحديث المؤشرات
  function updateIndicators() {
    indicators.forEach(function(indicator, index) {
      if (index === Math.floor(currentIndex / itemsPerView)) {
        indicator.classList.add('bg-accent');
        indicator.setAttribute('aria-selected', 'true');
      } else {
        indicator.classList.remove('bg-accent');
        indicator.setAttribute('aria-selected', 'false');
      }
    });
  }
  
  // تحريك الكاروسيل
  function moveCarousel() {
    var itemWidth = 100 / itemsPerView;
    var translateX = -currentIndex * itemWidth;
    carousel.style.transform = 'translateX(' + translateX + '%)';
    updateIndicators();
  }
  
  // التالي
  nextButton.addEventListener('click', function() {
    if (currentIndex < totalItems - itemsPerView) {
      currentIndex += itemsPerView;
      moveCarousel();
    }
  });
  
  // السابق
  prevButton.addEventListener('click', function() {
    if (currentIndex > 0) {
      currentIndex -= itemsPerView;
      moveCarousel();
    }
  });
  
  // النقر على المؤشرات
  indicators.forEach(function(indicator, index) {
    indicator.addEventListener('click', function() {
      currentIndex = index * itemsPerView;
      moveCarousel();
    });
  });
  
  // إعادة الحساب عند تغيير حجم النافذة
  window.addEventListener('resize', function() {
    itemsPerView = getItemsPerView();
    moveCarousel();
  });
  
  // التمهيد الأولي
  moveCarousel();
});

// ============================================
// 5. SETTINGS SIDEBAR + الدوائر الملونة
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var settingsToggle = document.getElementById('settings-toggle');
  var closeSettings = document.getElementById('close-settings');
  var settingsSidebar = document.getElementById('settings-sidebar');
  var resetSettingsBtn = document.getElementById('reset-settings');
  var fontOptions = document.querySelectorAll('.font-option');
  var themeColorsGrid = document.getElementById('theme-colors-grid');
  
  // فتح/إغلاق الـ Sidebar
  settingsToggle.addEventListener('click', function() {
    settingsSidebar.style.transform = 'translateX(0)';
    settingsSidebar.setAttribute('aria-hidden', 'false');
    settingsToggle.setAttribute('aria-expanded', 'true');
  });
  
  closeSettings.addEventListener('click', function() {
    settingsSidebar.style.transform = 'translateX(100%)';
    settingsSidebar.setAttribute('aria-hidden', 'true');
    settingsToggle.setAttribute('aria-expanded', 'false');
  });
  
  // إغلاق الـ Sidebar عند النقر خارجها
  document.addEventListener('click', function(event) {
    if (!settingsSidebar.contains(event.target) && 
        !settingsToggle.contains(event.target) && 
        settingsSidebar.style.transform === 'translateX(0px)') {
      settingsSidebar.style.transform = 'translateX(100%)';
      settingsSidebar.setAttribute('aria-hidden', 'true');
      settingsToggle.setAttribute('aria-expanded', 'false');
    }
  });
  
  // إنشاء الدوائر الملونة مع Gradient
  var colorSchemes = [
    { name: 'أزرق-بنفسجي', gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)' },
    { name: 'وردي-برتقالي', gradient: 'linear-gradient(135deg, #ec4899 0%, #f59e0b 100%)' },
    { name: 'أخضر-تركواز', gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)' },
    { name: 'أحمر-أصفر', gradient: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)' },
    { name: 'بنفسجي-وردي', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' },
    { name: 'تركواز-أزرق', gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)' },
    { name: 'ذهبي-أحمر', gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' },
    { name: 'أخضر-أزرق', gradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)' }
  ];
  
  // إضافة الدوائر إلى الـ Grid
  colorSchemes.forEach(function(scheme, index) {
    var colorCircle = document.createElement('button');
    colorCircle.className = 'color-circle w-10 h-10 rounded-full cursor-pointer border-2 border-white dark:border-slate-800 shadow-lg hover:scale-110 transition-transform duration-300';
    colorCircle.style.background = scheme.gradient;
    colorCircle.setAttribute('aria-label', 'تغيير اللون إلى ' + scheme.name);
    colorCircle.setAttribute('title', scheme.name);
    colorCircle.setAttribute('data-color-index', index);
    
    // إضافة تأثير عند النقر
    colorCircle.addEventListener('click', function() {
      applyColorScheme(scheme);
      highlightSelectedColor(this);
    });
    
    themeColorsGrid.appendChild(colorCircle);
  });
  
  // تطبيق م scheme الألوان
  function applyColorScheme(scheme) {
    document.documentElement.style.setProperty('--color-primary', getColorFromGradient(scheme.gradient, 0));
    document.documentElement.style.setProperty('--color-secondary', getColorFromGradient(scheme.gradient, 1));
    
    // حفظ الإعدادات
    localStorage.setItem('colorScheme', JSON.stringify(scheme));
  }
  
  // استخراج الألوان من Gradient
  function getColorFromGradient(gradient, position) {
    var colors = gradient.match(/#[a-fA-F0-9]{6}/g);
    return colors ? colors[position] || colors[0] : '#6366f1';
  }
  
  // تمييز اللون المحدد
  function highlightSelectedColor(selectedCircle) {
    var allCircles = themeColorsGrid.querySelectorAll('.color-circle');
    allCircles.forEach(function(circle) {
      circle.style.borderColor = '';
      circle.style.boxShadow = '';
    });
    
    selectedCircle.style.borderColor = '#ffffff';
    selectedCircle.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.5)';
  }
  
  // اختيار الخطوط
  fontOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      var selectedFont = this.getAttribute('data-font');
      
      // إزالة النشط من جميع الخيارات
      fontOptions.forEach(function(opt) {
        opt.classList.remove('active');
        opt.setAttribute('aria-checked', 'false');
      });
      
      // إضافة النشط للخيار المحدد
      this.classList.add('active');
      this.setAttribute('aria-checked', 'true');
      
      // تطبيق الخط
      document.body.className = document.body.className.replace(/font-\w+/g, '');
      document.body.classList.add('font-' + selectedFont);
      
      // حفظ الإعداد
      localStorage.setItem('selectedFont', selectedFont);
    });
  });
  
  // إعادة الضبط
  resetSettingsBtn.addEventListener('click', function() {
    // إعادة تعيين الألوان
    document.documentElement.style.removeProperty('--color-primary');
    document.documentElement.style.removeProperty('--color-secondary');
    
    // إعادة تعيين الخطوط
    fontOptions.forEach(function(opt) {
      opt.classList.remove('active');
      opt.setAttribute('aria-checked', 'false');
    });
    
    var defaultFont = document.querySelector('.font-option[data-font="tajawal"]');
    if (defaultFont) {
      defaultFont.classList.add('active');
      defaultFont.setAttribute('aria-checked', 'true');
    }
    
    document.body.className = document.body.className.replace(/font-\w+/g, '');
    document.body.classList.add('font-tajawal');
    
    // إزالة التمييز من الدوائر
    var allCircles = themeColorsGrid.querySelectorAll('.color-circle');
    allCircles.forEach(function(circle) {
      circle.style.borderColor = '';
      circle.style.boxShadow = '';
    });
    
    // حذف الإعدادات المحفوظة
    localStorage.removeItem('colorScheme');
    localStorage.removeItem('selectedFont');
  });
  
  // تحميل الإعدادات المحفوظة
  function loadSavedSettings() {
    // تحميل الألوان
    var savedColorScheme = localStorage.getItem('colorScheme');
    if (savedColorScheme) {
      var scheme = JSON.parse(savedColorScheme);
      applyColorScheme(scheme);
      
      // تمييز الدائرة المناسبة
      var circles = themeColorsGrid.querySelectorAll('.color-circle');
      circles.forEach(function(circle) {
        if (circle.style.background === scheme.gradient) {
          highlightSelectedColor(circle);
        }
      });
    }
    
    // تحميل الخط
    var savedFont = localStorage.getItem('selectedFont');
    if (savedFont) {
      fontOptions.forEach(function(opt) {
        opt.classList.remove('active');
        opt.setAttribute('aria-checked', 'false');
        if (opt.getAttribute('data-font') === savedFont) {
          opt.classList.add('active');
          opt.setAttribute('aria-checked', 'true');
          document.body.className = document.body.className.replace(/font-\w+/g, '');
          document.body.classList.add('font-' + savedFont);
        }
      });
    }
  }
  
  // تحميل الإعدادات عند البدء
  loadSavedSettings();
});

// ============================================
// 6. SCROLL TO TOP BUTTON
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var scrollToTopBtn = document.getElementById('scroll-to-top');
  
  // إظهار/إخفاء الزر عند التمرير
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.opacity = '1';
      scrollToTopBtn.style.visibility = 'visible';
    } else {
      scrollToTopBtn.style.opacity = '0';
      scrollToTopBtn.style.visibility = 'hidden';
    }
  });
  
  // التمرير للأعلى عند النقر
  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// ============================================
// 7. FORM HANDLING (اختياري)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var customSelects = document.querySelectorAll('.custom-select');
  
  customSelects.forEach(function(select) {
    var selectedText = select.querySelector('.selected-text');
    var optionsContainer = select.nextElementSibling;
    var options = optionsContainer.querySelectorAll('.custom-option');
    
    // فتح/إغلاق القائمة
    select.addEventListener('click', function(e) {
      e.stopPropagation();
      
      // إغلاق جميع القوائم الأخرى
      document.querySelectorAll('.custom-options').forEach(function(opt) {
        if (opt !== optionsContainer) {
          opt.style.display = 'none';
        }
      });
      
      // فتح/إغلاق القائمة الحالية
      if (optionsContainer.style.display === 'block') {
        optionsContainer.style.display = 'none';
        select.setAttribute('aria-expanded', 'false');
      } else {
        optionsContainer.style.display = 'block';
        select.setAttribute('aria-expanded', 'true');
      }
    });
    
    // اختيار خيار
    options.forEach(function(option) {
      option.addEventListener('click', function() {
        var value = this.getAttribute('data-value');
        selectedText.textContent = value;
        selectedText.style.color = '';
        optionsContainer.style.display = 'none';
        select.setAttribute('aria-expanded', 'false');
      });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function() {
      optionsContainer.style.display = 'none';
      select.setAttribute('aria-expanded', 'false');
    });
  });
});