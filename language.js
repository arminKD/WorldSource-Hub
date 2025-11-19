document.addEventListener('DOMContentLoaded', () => {
    // Kontrollera om översättningsdata finns
    if (typeof translations === 'undefined') {
        console.error("translations.js not loaded.");
        return;
    }

    const langSelect = document.getElementById('lang-select');
    const htmlElement = document.documentElement;

    // Hämta lagrat språk, standard är svenska (sv)
    // Observera: Denna variabel heter 'siteLanguage' i din language.js men 'lang' i din translations.js. 
    // Jag utgår från att 'siteLanguage' är den korrekta.
    let currentLang = localStorage.getItem('siteLanguage') || 'sv'; 
    
    // Lista över språk som skrivs från höger till vänster (RTL)
    const rtlLangs = ['ar', 'fa'];

    function translatePage(lang) {
        // 1. Ställ in språk och riktning på HTML-elementet
        htmlElement.lang = lang;
        htmlElement.dir = rtlLangs.includes(lang) ? 'rtl' : 'ltr';

        // 2. Hantera sidans titel (<title>)
        const titleElement = document.head.querySelector('title');
        const titleKey = titleElement.getAttribute('data-i18n-title');
        if (titleKey && translations[lang] && translations[lang][titleKey]) {
             document.title = translations[lang][titleKey];
        }

        // 3. Hantera övriga element med data-i18n
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // Särskild hantering för <input> element (värde)
                 if (element.tagName === 'INPUT' && element.type !== 'submit') {
                     // Låt input-värden vara som de är, ändra inte textContent
                 } else if (element.tagName === 'OPTION' || element.tagName === 'SELECT') {
                    // Låt options vara som de är
                 } else {
                     element.textContent = translations[lang][key];
                 }
            }
        });

        // 4. Hantera platshållare
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });

        // 5. Hantera default-text för SELECT (t.ex. Välj Land)
        document.querySelectorAll('select[data-i18n-select-default] option:first-child').forEach(option => {
             const key = option.parentElement.getAttribute('data-i18n-select-default');
             if (translations[lang] && translations[lang][key]) {
                 option.textContent = translations[lang][key];
             }
        });
        
        // 6. Uppdatera select-elementet om det är synligt (endast på Index.html)
        if (langSelect) {
            langSelect.value = lang;
        }
    }

    // --- Initiering av Selectorn (Körs endast på Index.html) ---
    if (langSelect && langSelect.options.length === 0) {
        // Lägg till alla tillgängliga språk från translations.js
        for (const langCode in translations) {
            const option = document.createElement('option');
            option.value = langCode;
            // Visar språk i listan som "SV", "EN", "ZH", etc.
            option.textContent = langCode.toUpperCase(); 
            langSelect.appendChild(option);
        }
        
        langSelect.value = currentLang;

        langSelect.addEventListener('change', (event) => {
            const newLang = event.target.value;
            localStorage.setItem('siteLanguage', newLang);
            translatePage(newLang);
        });
    }

    // Översätt sidan vid laddning
    translatePage(currentLang);
});