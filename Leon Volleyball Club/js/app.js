document.addEventListener('DOMContentLoaded', function() {
    initLanguageSystem();
    
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const languageSelector = document.querySelector('.language-selector');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    if (languageSelector) {
        const languageTrigger = languageSelector.querySelector('.language-trigger');
        
        languageTrigger.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                e.stopPropagation();
                languageSelector.classList.toggle('active');
            }
        });
        
        document.addEventListener('click', function(e) {
            if (!languageSelector.contains(e.target)) {
                languageSelector.classList.remove('active');
            }
        });
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (navLinks.classList.contains('active')) {
                    mobileMenuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80, 
                    behavior: 'smooth'
                });
                
                history.pushState(null, '', targetId);
                history.pushState(null, '', targetId);
            }
        });
    });
    
    window.addEventListener('popstate', function() {
        const hash = window.location.hash;
        if (hash) {
            const targetElement = document.querySelector(hash);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

function initLanguageSystem() {
    const defaultLanguage = localStorage.getItem('preferredLanguage') || 
                           (navigator.language.startsWith('mn') ? 'mn' : 'en');
    
    setLanguage(defaultLanguage);

    document.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            
            const languageSelector = document.querySelector('.language-selector');
            if (languageSelector) {
                languageSelector.classList.remove('active');
            }
            
            const languageTrigger = document.querySelector('.language-trigger');
            if (languageTrigger) {
                const flagClass = this.querySelector('.fi').className;
                const languageName = this.querySelector('span:not(.fi)').textContent;
                
                languageTrigger.innerHTML = `
                    <span class="${flagClass}"></span>
                    <span class="language-name">${languageName}</span>
                    <i class="fas fa-chevron-down"></i>
                `;
            }
        });
    });
    
    updateLanguageTrigger(defaultLanguage);
}

function setLanguage(lang) {
    localStorage.setItem('preferredLanguage', lang);
    
    document.documentElement.setAttribute('lang', lang);
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = LanguageManager.getTranslation(key, lang);
        
        if (translation) {
           
            if (element.tagName === 'INPUT' && element.getAttribute('type') === 'text') {
                element.setAttribute('placeholder', translation);
            } 
            
            else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'BUTTON') {
                element.value = translation;
            } 
            
            else {
                element.textContent = translation;
            }
        }
    });
    
   
    updateLanguageTrigger(lang);
    
   
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
}

function updateLanguageTrigger(lang) {
    const languageTrigger = document.querySelector('.language-trigger');
    if (!languageTrigger) return;
    
    
    const languageOption = document.querySelector(`.language-option[data-lang="${lang}"]`);
    if (!languageOption) return;
    
    const flagClass = languageOption.querySelector('.fi').className;
    const languageName = languageOption.querySelector('span:not(.fi)').textContent;
    
    
    languageTrigger.innerHTML = `
        <span class="${flagClass}"></span>
        <span class="language-name">${languageName}</span>
        <i class="fas fa-chevron-down"></i>
    `;
}
